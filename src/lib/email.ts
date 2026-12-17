import { Resend } from "resend";
import { render } from "@react-email/render";
import { prisma } from "./prisma";
import { EMAIL_TEMPLATES } from "./constants";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  from?: string;
  replyTo?: string;
  tags?: { name: string; value: string }[];
}

export interface TemplateEmailOptions {
  to: string | string[];
  template: string;
  data: Record<string, any>;
  from?: string;
  replyTo?: string;
  tags?: { name: string; value: string }[];
}

const defaultFrom = process.env.EMAIL_FROM || "Studio <hello@studio.com>";
const defaultReplyTo = process.env.EMAIL_REPLY_TO || "support@studio.com";

export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const result = await resend.emails.send({
      from: options.from || defaultFrom,
      to: Array.isArray(options.to) ? options.to : [options.to],
      subject: options.subject,
      html: options.html,
      text: options.text,
      replyTo: options.replyTo || defaultReplyTo,
      tags: options.tags,
    });

    return { success: true, id: result.data?.id };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
  }
}

export async function sendTemplateEmail(options: TemplateEmailOptions): Promise<{ success: boolean; id?: string; error?: string }> {
  // Get template from database
  const template = await prisma.emailTemplate.findUnique({
    where: { name: options.template },
  });

  if (!template || !template.isActive) {
    return { success: false, error: `Template "${options.template}" not found or inactive` };
  }

  // Render HTML with data
  let html = template.htmlContent;
  let text = template.textContent || "";

  // Simple variable replacement (in production, use a proper template engine)
  for (const [key, value] of Object.entries(options.data)) {
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
    html = html.replace(regex, String(value));
    text = text.replace(regex, String(value));
  }

  return sendEmail({
    to: options.to,
    subject: template.subject,
    html,
    text,
    from: options.from,
    replyTo: options.replyTo,
    tags: options.tags,
  });
}

// Pre-built email functions for common scenarios
export async function sendBookingConfirmation(booking: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "booking-confirmation",
    data: {
      clientName: client.name,
      bookingNumber: booking.bookingNumber,
      sessionType: booking.sessionType,
      date: new Date(booking.eventDate).toLocaleDateString(),
      time: booking.startTime,
      location: booking.location,
      photographer: booking.photographer?.name,
      packageName: booking.package?.name,
      depositAmount: booking.depositAmount,
      portalLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/sessions/${booking.id}`,
    },
    tags: [{ name: "booking", value: booking.id }],
  });
}

export async function sendDepositReceived(booking: any, client: any, amount: number) {
  return sendTemplateEmail({
    to: client.email,
    template: "deposit-received",
    data: {
      clientName: client.name,
      bookingNumber: booking.bookingNumber,
      amount: amount.toFixed(2),
      balanceDue: (booking.balanceDue || 0).toFixed(2),
      receiptLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/invoices/${booking.invoiceId}`,
    },
    tags: [{ name: "payment", value: booking.id }],
  });
}

export async function sendBookingReminder(booking: any, client: any, hoursBefore: number) {
  const template = hoursBefore <= 24 ? "booking-reminder-24h" : "booking-reminder-48h";
  
  return sendTemplateEmail({
    to: client.email,
    template,
    data: {
      clientName: client.name,
      bookingNumber: booking.bookingNumber,
      date: new Date(booking.eventDate).toLocaleDateString(),
      time: booking.startTime,
      location: booking.location,
      photographer: booking.photographer?.name,
      whatToBring: hoursBefore <= 24 ? "Final checklist attached" : "See your portal for details",
      contactInfo: booking.photographer?.user?.phone || "Contact us via portal",
    },
    tags: [{ name: "reminder", value: booking.id }],
  });
}

export async function sendGalleryReady(gallery: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "gallery-ready",
    data: {
      clientName: client.name,
      galleryName: gallery.name,
      galleryLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/galleries/${gallery.slug}`,
      expiresAt: gallery.expiresAt ? new Date(gallery.expiresAt).toLocaleDateString() : "30 days",
      downloadInstructions: "Click the link above to view and download your images",
    },
    tags: [{ name: "gallery", value: gallery.id }],
  });
}

export async function sendGalleryExpiring(gallery: any, client: any, daysRemaining: number) {
  const template = daysRemaining <= 1 ? "gallery-expiring-1d" : "gallery-expiring-7d";
  
  return sendTemplateEmail({
    to: client.email,
    template,
    data: {
      clientName: client.name,
      galleryName: gallery.name,
      galleryLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/galleries/${gallery.slug}`,
      daysRemaining,
      urgent: daysRemaining <= 1,
    },
    tags: [{ name: "gallery-expiry", value: gallery.id }],
  });
}

export async function sendDeliveryComplete(gallery: any, client: any, downloadLinks: string[]) {
  return sendTemplateEmail({
    to: client.email,
    template: "delivery-complete",
    data: {
      clientName: client.name,
      galleryName: gallery.name,
      downloadLinks: downloadLinks.join("\n"),
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    },
    tags: [{ name: "delivery", value: gallery.id }],
  });
}

export async function sendContractSent(contract: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "contract-sent",
    data: {
      clientName: client.name,
      contractTitle: contract.title,
      contractLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/contracts/${contract.id}`,
      expiresAt: contract.expiresAt ? new Date(contract.expiresAt).toLocaleDateString() : "14 days",
    },
    tags: [{ name: "contract", value: contract.id }],
  });
}

export async function sendContractSigned(contract: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "contract-signed",
    data: {
      clientName: client.name,
      contractTitle: contract.title,
      signedAt: new Date(contract.signedAt!).toLocaleDateString(),
      nextSteps: "Your session is now confirmed. We'll be in touch as the date approaches.",
    },
    tags: [{ name: "contract", value: contract.id }],
  });
}

export async function sendInvoiceSent(invoice: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "invoice-sent",
    data: {
      clientName: client.name,
      invoiceNumber: invoice.invoiceNumber,
      amount: invoice.totalAmount.toFixed(2),
      dueDate: new Date(invoice.dueDate).toLocaleDateString(),
      payLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/invoices/${invoice.id}`,
    },
    tags: [{ name: "invoice", value: invoice.id }],
  });
}

export async function sendInvoiceOverdue(invoice: any, client: any, daysOverdue: number) {
  return sendTemplateEmail({
    to: client.email,
    template: "invoice-overdue",
    data: {
      clientName: client.name,
      invoiceNumber: invoice.invoiceNumber,
      amount: invoice.balanceDue.toFixed(2),
      daysOverdue,
      payLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/invoices/${invoice.id}`,
    },
    tags: [{ name: "invoice-overdue", value: invoice.id }],
  });
}

export async function sendPaymentFailed(booking: any, client: any, amount: number, retryLink: string) {
  return sendTemplateEmail({
    to: client.email,
    template: "payment-failed",
    data: {
      clientName: client.name,
      bookingNumber: booking.bookingNumber,
      amount: amount.toFixed(2),
      retryLink,
      supportLink: `${process.env.NEXT_PUBLIC_APP_URL}/contact`,
    },
    tags: [{ name: "payment-failed", value: booking.id }],
  });
}

export async function sendReviewRequest(gallery: any, client: any, photographer: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "review-request",
    data: {
      clientName: client.name,
      galleryName: gallery.name,
      reviewLink: `${process.env.NEXT_PUBLIC_APP_URL}/review/${gallery.id}`,
      photographerName: photographer.name,
    },
    tags: [{ name: "review", value: gallery.id }],
  });
}

export async function sendSubscriptionRenewal(subscription: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "subscription-renewal",
    data: {
      clientName: client.name,
      planName: subscription.name,
      amount: subscription.price.toFixed(2),
      date: new Date(subscription.currentPeriodEnd).toLocaleDateString(),
      manageLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/subscriptions/${subscription.id}`,
    },
    tags: [{ name: "subscription", value: subscription.id }],
  });
}

export async function sendSubscriptionCancelled(subscription: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "subscription-cancelled",
    data: {
      clientName: client.name,
      planName: subscription.name,
      endDate: new Date(subscription.currentPeriodEnd).toLocaleDateString(),
      reactivateLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/subscriptions/${subscription.id}/reactivate`,
    },
    tags: [{ name: "subscription-cancelled", value: subscription.id }],
  });
}

export async function sendGiftCardPurchased(giftCard: any, purchaser: any, recipientEmail?: string) {
  const recipient = recipientEmail || purchaser.email;
  
  return sendTemplateEmail({
    to: recipient,
    template: "gift-card-purchased",
    data: {
      purchaserName: purchaser.name,
      recipientName: giftCard.recipientName || "Friend",
      code: giftCard.code,
      amount: giftCard.initialBalance.toFixed(2),
      message: giftCard.message,
      pdfLink: `${process.env.NEXT_PUBLIC_APP_URL}/gift-cards/${giftCard.code}/pdf`,
    },
    tags: [{ name: "gift-card", value: giftCard.id }],
  });
}

export async function sendGiftCardReceived(giftCard: any, sender: any, recipient: any) {
  return sendTemplateEmail({
    to: recipient.email,
    template: "gift-card-received",
    data: {
      recipientName: recipient.name,
      senderName: sender.name,
      code: giftCard.code,
      amount: giftCard.initialBalance.toFixed(2),
      message: giftCard.message,
      redeemLink: `${process.env.NEXT_PUBLIC_APP_URL}/shop?giftcard=${giftCard.code}`,
    },
    tags: [{ name: "gift-card-received", value: giftCard.id }],
  });
}

export async function sendOrderConfirmation(order: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "order-confirmation",
    data: {
      clientName: client.name,
      orderNumber: order.orderNumber,
      items: order.items.map((item: any) => `${item.name} x${item.quantity} - $${item.totalPrice.toFixed(2)}`).join("\n"),
      total: order.totalAmount.toFixed(2),
      shippingAddress: `${order.shippingAddress.line1}, ${order.shippingAddress.city}, ${order.shippingAddress.state}`,
      estimatedDelivery: order.estimatedDelivery ? new Date(order.estimatedDelivery).toLocaleDateString() : "TBD",
    },
    tags: [{ name: "order", value: order.id }],
  });
}

export async function sendOrderShipped(order: any, client: any, shipment: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "order-shipped",
    data: {
      clientName: client.name,
      orderNumber: order.orderNumber,
      trackingNumber: shipment.trackingNumber,
      carrier: shipment.carrier,
      trackingLink: shipment.trackingUrl,
      items: shipment.items.map((item: any) => item.name).join(", "),
    },
    tags: [{ name: "shipment", value: shipment.id }],
  });
}

export async function sendCourseEnrollment(course: any, client: any) {
  return sendTemplateEmail({
    to: client.email,
    template: "course-enrollment",
    data: {
      clientName: client.name,
      courseTitle: course.title,
      courseLink: `${process.env.NEXT_PUBLIC_APP_URL}/client/courses/${course.id}`,
      modules: course.modules?.map((m: any) => m.title).join(", ") || "Coming soon",
      certificateInfo: course.certificateEnabled ? "Certificate available upon completion" : "No certificate for this course",
    },
    tags: [{ name: "course", value: course.id }],
  });
}

export async function sendWelcomeEmail(user: any, photographer?: any) {
  return sendTemplateEmail({
    to: user.email,
    template: "welcome",
    data: {
      clientName: user.name,
      portalLink: `${process.env.NEXT_PUBLIC_APP_URL}/client`,
      photographerName: photographer?.name || "our team",
      nextSteps: "Browse our portfolio, book a session, or shop our products",
    },
    tags: [{ name: "welcome", value: user.id }],
  });
}

// Bulk email for marketing
export async function sendBulkEmail(
  recipients: string[],
  template: string,
  data: Record<string, any>,
  batchSize = 50
): Promise<{ sent: number; failed: number; errors: string[] }> {
  const errors: string[] = [];
  let sent = 0;
  let failed = 0;

  for (let i = 0; i < recipients.length; i += batchSize) {
    const batch = recipients.slice(i, i + batchSize);
    
    const promises = batch.map(async (email) => {
      const result = await sendTemplateEmail({
        to: email,
        template,
        data: { ...data, unsubscribeLink: `${process.env.NEXT_PUBLIC_APP_URL}/unsubscribe?email=${email}` },
      });
      
      if (!result.success) {
        failed++;
        errors.push(`${email}: ${result.error}`);
      } else {
        sent++;
      }
    });

    await Promise.all(promises);
    
    // Rate limiting delay between batches
    if (i + batchSize < recipients.length) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }

  return { sent, failed, errors };
}