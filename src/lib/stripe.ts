import Stripe from "stripe";
import { prisma } from "./prisma";
import { formatCurrency } from "./utils";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia",
  typescript: true,
  maxNetworkRetries: 3,
});

// ============================================
// CUSTOMER MANAGEMENT
// ============================================

export async function getOrCreateStripeCustomer(userId: string): Promise<Stripe.Customer> {
  // First try to find the client profile for this user
  const client = await prisma.client.findUnique({
    where: { userId },
    select: { id: true, user: { select: { email: true, name: true } }, stripeCustomerId: true },
  });

  if (!client) throw new Error("Client profile not found");

  if (client.stripeCustomerId) {
    try {
      const customer = await stripe.customers.retrieve(client.stripeCustomerId);
      if (!customer.deleted) return customer as Stripe.Customer;
    } catch {
      // Customer deleted, create new one
    }
  }

  const customer = await stripe.customers.create({
    email: client.user.email,
    name: client.user.name || undefined,
    metadata: { userId },
  });

  await prisma.client.update({
    where: { userId },
    data: { stripeCustomerId: customer.id },
  });

  return customer;
}

export async function updateStripeCustomer(customerId: string, data: Stripe.CustomerUpdateParams) {
  return stripe.customers.update(customerId, data);
}

// ============================================
// PAYMENT INTENTS
// ============================================

export interface CreatePaymentIntentParams {
  amount: number; // in cents
  currency?: string;
  customerId: string;
  bookingId?: string;
  orderId?: string;
  subscriptionId?: string;
  description?: string;
  metadata?: Record<string, string>;
  automaticPaymentMethods?: { enabled: boolean; allowRedirects?: "never" | "always" };
  setupFutureUsage?: "off_session" | "on_session";
}

export async function createPaymentIntent(params: CreatePaymentIntentParams): Promise<Stripe.PaymentIntent> {
  return stripe.paymentIntents.create({
    amount: Math.round(params.amount),
    currency: params.currency || "usd",
    customer: params.customerId,
    description: params.description,
    metadata: {
      bookingId: params.bookingId || "",
      orderId: params.orderId || "",
      subscriptionId: params.subscriptionId || "",
      ...params.metadata,
    },
    automatic_payment_methods: params.automaticPaymentMethods || { enabled: true },
    setup_future_usage: params.setupFutureUsage,
  });
}

export async function confirmPaymentIntent(paymentIntentId: string, paymentMethodId?: string) {
  return stripe.paymentIntents.confirm(paymentIntentId, {
    payment_method: paymentMethodId,
  });
}

export async function cancelPaymentIntent(paymentIntentId: string) {
  return stripe.paymentIntents.cancel(paymentIntentId);
}

// ============================================
// REFUNDS
// ============================================

export interface CreateRefundParams {
  paymentIntentId: string;
  amount?: number; // in cents, partial refund
  reason?: "duplicate" | "fraudulent" | "requested_by_customer";
  metadata?: Record<string, string>;
}

export async function createRefund(params: CreateRefundParams): Promise<Stripe.Refund> {
  return stripe.refunds.create({
    payment_intent: params.paymentIntentId,
    amount: params.amount,
    reason: params.reason,
    metadata: params.metadata,
  });
}

// ============================================
// SUBSCRIPTIONS
// ============================================

export interface CreateSubscriptionParams {
  customerId: string;
  priceId: string;
  paymentMethodId?: string;
  trialDays?: number;
  metadata?: Record<string, string>;
  promotionCode?: string;
}

export async function createSubscription(params: CreateSubscriptionParams): Promise<Stripe.Subscription> {
  return stripe.subscriptions.create({
    customer: params.customerId,
    items: [{ price: params.priceId }],
    payment_behavior: "default_incomplete",
    payment_settings: {
      save_default_payment_method: "on_subscription",
    },
    expand: ["latest_invoice.payment_intent"],
    trial_period_days: params.trialDays,
    metadata: params.metadata,
    promotion_code: params.promotionCode,
  });
}

export async function updateSubscription(subscriptionId: string, params: Stripe.SubscriptionUpdateParams) {
  return stripe.subscriptions.update(subscriptionId, params);
}

export async function cancelSubscription(subscriptionId: string, atPeriodEnd = true) {
  if (atPeriodEnd) {
    return stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });
  }
  return stripe.subscriptions.cancel(subscriptionId);
}

export async function resumeSubscription(subscriptionId: string) {
  return stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: false,
  });
}

export async function getSubscription(subscriptionId: string) {
  return stripe.subscriptions.retrieve(subscriptionId);
}

// ============================================
// PRICES & PRODUCTS
// ============================================

export async function createStripeProduct(data: {
  name: string;
  description?: string;
  metadata?: Record<string, string>;
  images?: string[];
}): Promise<Stripe.Product> {
  return stripe.products.create({
    name: data.name,
    description: data.description,
    metadata: data.metadata,
    images: data.images,
  });
}

export async function createStripePrice(data: {
  productId: string;
  unitAmount: number; // in cents
  currency?: string;
  recurring?: { interval: "month" | "year"; intervalCount?: number };
  nickname?: string;
  metadata?: Record<string, string>;
}): Promise<Stripe.Price> {
  return stripe.prices.create({
    product: data.productId,
    unit_amount: Math.round(data.unitAmount),
    currency: data.currency || "usd",
    recurring: data.recurring,
    nickname: data.nickname,
    metadata: data.metadata,
  });
}

export async function createSubscriptionPrice(data: {
  productName: string;
  unitAmount: number;
  interval: "month" | "year";
  intervalCount?: number;
  metadata?: Record<string, string>;
}): Promise<{ product: Stripe.Product; price: Stripe.Price }> {
  const product = await createStripeProduct({
    name: data.productName,
    metadata: data.metadata,
  });

  const price = await createStripePrice({
    productId: product.id,
    unitAmount: data.unitAmount,
    recurring: {
      interval: data.interval,
      intervalCount: data.intervalCount || 1,
    },
    metadata: data.metadata,
  });

  return { product, price };
}

// ============================================
// CHECKOUT SESSIONS
// ============================================

export interface CreateCheckoutSessionParams {
  customerId: string;
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[];
  mode: "payment" | "subscription" | "setup";
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
  allowPromotionCodes?: boolean;
  billingAddressCollection?: "auto" | "required";
  shippingAddressCollection?: Stripe.Checkout.SessionCreateParams.ShippingAddressCollection;
  subscriptionData?: Stripe.Checkout.SessionCreateParams.SubscriptionData;
  paymentIntentData?: Stripe.Checkout.SessionCreateParams.PaymentIntentData;
}

export async function createCheckoutSession(params: CreateCheckoutSessionParams): Promise<Stripe.Checkout.Session> {
  return stripe.checkout.sessions.create({
    customer: params.customerId,
    line_items: params.lineItems,
    mode: params.mode,
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    metadata: params.metadata,
    allow_promotion_codes: params.allowPromotionCodes || true,
    billing_address_collection: params.billingAddressCollection,
    shipping_address_collection: params.shippingAddressCollection,
    subscription_data: params.subscriptionData,
    payment_intent_data: params.paymentIntentData,
  });
}

// ============================================
// CUSTOMER PORTAL
// ============================================

export async function createPortalSession(customerId: string, returnUrl: string): Promise<Stripe.BillingPortal.Session> {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

// ============================================
// CONNECT (for photographer payouts)
// ============================================

export async function createConnectAccount(data: {
  email: string;
  country: string;
  type?: "standard" | "express" | "custom";
  businessType?: "individual" | "company";
  businessName?: string;
}): Promise<Stripe.Account> {
  return stripe.accounts.create({
    email: data.email,
    country: data.country,
    type: data.type || "express",
    business_type: data.businessType,
    business_profile: {
      name: data.businessName,
    },
    capabilities: {
      card_payments: { requested: true },
      transfers: { requested: true },
    },
  });
}

export async function createAccountLink(accountId: string, refreshUrl: string, returnUrl: string): Promise<Stripe.AccountLink> {
  return stripe.accountLinks.create({
    account: accountId,
    refresh_url: refreshUrl,
    return_url: returnUrl,
    type: "account_onboarding",
  });
}

export async function createLoginLink(accountId: string): Promise<Stripe.LoginLink> {
  return stripe.accounts.createLoginLink(accountId);
}

export async function getConnectAccount(accountId: string): Promise<Stripe.Account> {
  return stripe.accounts.retrieve(accountId);
}

export async function updateConnectAccount(accountId: string, data: Stripe.AccountUpdateParams): Promise<Stripe.Account> {
  return stripe.accounts.update(accountId, data);
}

// ============================================
// TRANSFERS (payouts to photographers)
// ============================================

export async function createTransfer(params: {
  amount: number; // in cents
  currency: string;
  destination: string; // connected account ID
  sourceTransaction?: string;
  metadata?: Record<string, string>;
}): Promise<Stripe.Transfer> {
  return stripe.transfers.create({
    amount: Math.round(params.amount),
    currency: params.currency,
    destination: params.destination,
    source_transaction: params.sourceTransaction,
    metadata: params.metadata,
  });
}

// ============================================
// WEBHOOK HANDLERS
// ============================================

export function constructWebhookEvent(payload: string | Buffer, signature: string): Stripe.Event {
  return stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!);
}

// ============================================
// HELPERS
// ============================================

export function calculatePlatformFee(amount: number, feePercent = 10): number {
  return Math.round(amount * (feePercent / 100));
}

export function calculatePhotographerAmount(totalAmount: number, platformFeePercent = 10): number {
  const fee = calculatePlatformFee(totalAmount, platformFeePercent);
  return totalAmount - fee;
}

export function formatStripeAmount(amount: number, currency = "usd"): string {
  return formatCurrency(amount / 100, currency.toUpperCase());
}

export function parseStripeAmount(formatted: string): number {
  // Reverse of formatCurrency - simplified
  const num = parseFloat(formatted.replace(/[^0-9.-]/g, ""));
  return Math.round(num * 100);
}

// ============================================
// INVOICES
// ============================================

export async function createStripeInvoice(params: {
  customerId: string;
  lineItems: { price: string; quantity?: number; description?: string }[];
  collectionMethod?: "charge_automatically" | "send_invoice";
  dueDays?: number;
  metadata?: Record<string, string>;
  description?: string;
}): Promise<Stripe.Invoice> {
  const invoice = await stripe.invoices.create({
    customer: params.customerId,
    collection_method: params.collectionMethod || "charge_automatically",
    days_until_due: params.dueDays || 30,
    metadata: params.metadata,
    description: params.description,
  });

  // Add line items
  for (const item of params.lineItems) {
    await stripe.invoiceItems.create({
      customer: params.customerId,
      price: item.price,
      quantity: item.quantity || 1,
      description: item.description,
      invoice: invoice.id,
    });
  }

  return stripe.invoices.retrieve(invoice.id);
}

export async function finalizeInvoice(invoiceId: string): Promise<Stripe.Invoice> {
  return stripe.invoices.finalizeInvoice(invoiceId, { auto_advance: true });
}

export async function sendInvoice(invoiceId: string): Promise<Stripe.Invoice> {
  return stripe.invoices.sendInvoice(invoiceId);
}

export async function payInvoice(invoiceId: string): Promise<Stripe.Invoice> {
  return stripe.invoices.pay(invoiceId);
}

// ============================================
// PROMOTION CODES
// ============================================

export async function createPromotionCode(params: {
  code: string;
  percentOff?: number;
  amountOff?: number;
  currency?: string;
  duration: "once" | "repeating" | "forever";
  durationInMonths?: number;
  maxRedemptions?: number;
  metadata?: Record<string, string>;
}): Promise<Stripe.PromotionCode> {
  // First create coupon
  const coupon = await stripe.coupons.create({
    percent_off: params.percentOff,
    amount_off: params.amountOff,
    currency: params.currency,
    duration: params.duration,
    duration_in_months: params.durationInMonths,
    max_redemptions: params.maxRedemptions,
    metadata: params.metadata,
  });

  // Then create promotion code
  return stripe.promotionCodes.create({
    coupon: coupon.id,
    code: params.code.toUpperCase(),
    restrictions: {
      first_time_transaction: false,
    },
  });
}

export async function validatePromotionCode(code: string): Promise<Stripe.PromotionCode | null> {
  const codes = await stripe.promotionCodes.list({
    code: code.toUpperCase(),
    active: true,
    limit: 1,
  });

  return codes.data[0] || null;
}

// ============================================
// GIFT CARDS (using Stripe Gift Cards or custom)
// ============================================

export async function createGiftCardPaymentIntent(amount: number, customerId: string, metadata: Record<string, string>) {
  return createPaymentIntent({
    amount,
    customerId,
    description: "Gift Card Purchase",
    metadata: { type: "GIFT_CARD", ...metadata },
  });
}

// ============================================
// DISPUTES
// ============================================

export async function getDispute(disputeId: string): Promise<Stripe.Dispute> {
  return stripe.disputes.retrieve(disputeId);
}

export async function updateDispute(disputeId: string, evidence: Stripe.DisputeUpdateParams): Promise<Stripe.Dispute> {
  return stripe.disputes.update(disputeId, evidence);
}

export async function closeDispute(disputeId: string): Promise<Stripe.Dispute> {
  return stripe.disputes.close(disputeId);
}