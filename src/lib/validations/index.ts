import { z } from "zod";

// ============================================
// SESSION TYPE ENUM (for validation)
// ============================================

enum SessionType {
  WEDDING = "WEDDING",
  PORTRAIT = "PORTRAIT",
  COMMERCIAL = "COMMERCIAL",
  EVENT = "EVENT",
  ENGAGEMENT = "ENGAGEMENT",
  FAMILY = "FAMILY",
  MATERNITY = "MATERNITY",
  NEWBORN = "NEWBORN",
  HEADSHOT = "HEADSHOT",
  REAL_ESTATE = "REAL_ESTATE",
  PRODUCT = "PRODUCT",
  OTHER = "OTHER",
}

// ============================================
// COMMON VALIDATIONS
// ============================================

export const emailSchema = z.string().email("Invalid email address").min(1).max(255);
export const phoneSchema = z.string().regex(/^[\d\s\-\(\)\+]{10,20}$/, "Invalid phone number");
export const urlSchema = z.string().url("Invalid URL").optional().or(z.literal(""));
export const slugSchema = z.string().regex(/^[a-z0-9-]+$/, "Invalid slug").min(1).max(100);

export const nameSchema = z.string().min(1, "Name is required").max(100);
export const descriptionSchema = z.string().max(5000).optional();
export const shortDescriptionSchema = z.string().max(500).optional();

export const priceSchema = z.number().nonnegative().multipleOf(0.01);
export const positivePriceSchema = z.number().positive().multipleOf(0.01);
export const percentageSchema = z.number().min(0).max(100).multipleOf(0.01);

export const dateStringSchema = z.string().datetime({ offset: true });
export const dateOnlySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)");
export const timeStringSchema = z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format (HH:mm)");

export const timezoneSchema = z.string().min(1).max(50);

// ============================================
// AUTH VALIDATIONS
// ============================================

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters"),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
  confirmPassword: z.string(),
  role: z.enum(["CLIENT", "PHOTOGRAPHER"]).optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  password: z.string().min(8).max(128),
  confirmPassword: z.string(),
  token: z.string().min(1),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const magicLinkSchema = z.object({
  email: emailSchema,
});

export const verifyMagicLinkSchema = z.object({
  token: z.string().min(1),
  callbackUrl: z.string().url().optional(),
});

// ============================================
// USER PROFILE VALIDATIONS
// ============================================

export const updateProfileSchema = z.object({
  name: nameSchema.optional(),
  phone: phoneSchema.optional(),
  timezone: timezoneSchema.optional(),
  locale: z.string().length(2).optional(),
  avatar: urlSchema,
});

export const updateClientProfileSchema = z.object({
  companyName: z.string().max(100).optional(),
  referralSource: z.string().max(100).optional(),
});

export const addressSchema = z.object({
  type: z.enum(["billing", "shipping", "studio", "event"]),
  name: z.string().max(50).optional(),
  line1: z.string().min(1).max(200),
  line2: z.string().max(200).optional(),
  city: z.string().min(1).max(100),
  state: z.string().min(1).max(100),
  postalCode: z.string().min(1).max(20),
  country: z.string().length(2).default("US"),
  phone: phoneSchema.optional(),
  isDefault: z.boolean().optional(),
  instructions: z.string().max(500).optional(),
});

// ============================================
// PHOTOGRAPHER VALIDATIONS
// ============================================

export const photographerProfileSchema = z.object({
  bio: z.string().max(3000).optional(),
  shortBio: z.string().max(500).optional(),
  specialties: z.array(z.nativeEnum(SessionType)).optional(),
  experienceYears: z.number().int().min(0).max(100).optional(),
  baseLocation: z.string().min(1).max(200).optional(),
  travelRadius: z.number().int().min(0).max(500).optional(),
  travelFee: priceSchema.optional(),
  equipment: z.array(z.string()).optional(),
  portfolioImages: z.array(urlSchema).optional(),
  socialLinks: z.record(urlSchema).optional(),
  hourlyRate: priceSchema.optional(),
  dayRate: priceSchema.optional(),
});

export const availabilitySchema = z.object({
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  isRecurring: z.boolean().optional(),
  specificDate: dateOnlySchema.optional(),
  isBlocked: z.boolean().optional(),
  reason: z.string().max(200).optional(),
}).refine((data) => {
  if (data.specificDate) return true;
  return data.startTime < data.endTime;
}, {
  message: "Start time must be before end time",
  path: ["endTime"],
});

export const blockedTimeSchema = z.object({
  photographerId: z.string().cuid(),
  startDate: dateStringSchema,
  endDate: dateStringSchema,
  reason: z.string().max(200),
  isAllDay: z.boolean().optional(),
});

// ============================================
// PACKAGE VALIDATIONS
// ============================================

export const packageSchema = z.object({
  name: nameSchema,
  slug: slugSchema,
  description: descriptionSchema,
  shortDescription: shortDescriptionSchema,
  sessionType: z.nativeEnum(SessionType),
  durationMinutes: z.number().int().min(15).max(1440),
  basePrice: positivePriceSchema,
  depositType: z.enum(["PERCENTAGE", "FIXED"]).default("PERCENTAGE"),
  depositValue: percentageSchema.default(25),
  includes: z.array(z.string()).optional(),
  excludes: z.array(z.string()).optional(),
  maxAttendees: z.number().int().positive().optional(),
  deliveryTimeDays: z.number().int().min(0).max(365).default(30),
  revisionsIncluded: z.number().int().min(0).max(10).default(2),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).default(0),
  coverImage: urlSchema,
  galleryImages: z.array(urlSchema).optional(),
});

export const packageAddOnSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
  price: positivePriceSchema,
  type: z.enum([
    "EXTRA_HOUR",
    "SECOND_SHOOTER",
    "DRONE",
    "ALBUM",
    "PRINTS",
    "RUSH_DELIVERY",
    "RAW_FILES",
    "ENGAGEMENT_SESSION",
    "PARENT_ALBUM",
    "USB_DRIVE",
    "CANVAS",
    "OTHER",
  ]),
  isRequired: z.boolean().default(false),
  maxQuantity: z.number().int().positive().optional(),
  sortOrder: z.number().int().min(0).default(0),
});

// ============================================
// BOOKING VALIDATIONS
// ============================================

export const bookingSchema = z.object({
  packageId: z.string().cuid(),
  photographerId: z.string().cuid().optional(),
  sessionType: z.nativeEnum(SessionType),
  eventDate: dateOnlySchema,
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  timezone: timezoneSchema,
  location: z.string().min(1).max(500),
  venueName: z.string().max(200).optional(),
  venueAddress: z.string().max(500).optional(),
  guestCount: z.number().int().positive().optional(),
  specialRequests: z.string().max(3000).optional(),
  questionnaire: z.record(z.unknown()).optional(),
  addOnIds: z.array(z.string().cuid()).optional(),
});

export const bookingUpdateSchema = z.object({
  eventDate: dateOnlySchema.optional(),
  startTime: timeStringSchema.optional(),
  endTime: timeStringSchema.optional(),
  location: z.string().max(500).optional(),
  venueName: z.string().max(200).optional(),
  venueAddress: z.string().max(500).optional(),
  guestCount: z.number().int().positive().optional(),
  specialRequests: z.string().max(3000).optional(),
  questionnaire: z.record(z.unknown()).optional(),
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "DEPOSIT_PAID",
    "FULLY_PAID",
    "CANCELLED",
    "REFUNDED",
    "RESCHEDULED",
  ]).optional(),
});

export const rescheduleSchema = z.object({
  newEventDate: dateOnlySchema,
  newStartTime: timeStringSchema,
  newEndTime: timeStringSchema,
  reason: z.string().max(500).optional(),
});

export const cancelBookingSchema = z.object({
  reason: z.string().min(1, "Cancellation reason is required").max(1000),
  refundAmount: priceSchema.optional(),
});

// ============================================
// CONTRACT VALIDATIONS
// ============================================

export const contractSchema = z.object({
  title: nameSchema,
  content: z.string().min(1, "Contract content is required"),
  templateId: z.string().optional(),
  expiresAt: dateStringSchema.optional(),
  clientId: z.string().cuid(),
  bookingId: z.string().cuid().optional(),
});

export const signContractSchema = z.object({
  signatureData: z.string().min(1, "Signature is required"),
  signedBy: nameSchema,
  ipAddress: z.string().optional(),
});

// ============================================
// GALLERY VALIDATIONS
// ============================================

export const gallerySchema = z.object({
  name: nameSchema,
  slug: slugSchema.optional(),
  description: descriptionSchema,
  clientId: z.string().cuid(),
  photographerId: z.string().cuid(),
  bookingId: z.string().cuid().optional(),
  watermarkEnabled: z.boolean().default(true),
  watermarkText: z.string().max(100).optional(),
  watermarkOpacity: z.number().int().min(0).max(100).default(30),
  downloadEnabled: z.boolean().default(true),
  downloadOriginal: z.boolean().default(false),
  expiresAt: dateStringSchema.optional(),
  password: z.string().max(50).optional(),
  allowComments: z.boolean().default(true),
  allowFavorites: z.boolean().default(true),
  allowRating: z.boolean().default(true),
  sortOrder: z.enum(["custom", "date", "name", "rating"]).default("custom"),
});

export const galleryUpdateSchema = gallerySchema.partial().omit({ clientId: true, photographerId: true });

export const galleryShareSchema = z.object({
  name: z.string().max(100).optional(),
  permissions: z.array(z.enum(["view", "download", "comment", "favorite", "rate"])).default(["view"]),
  expiresAt: dateStringSchema.optional(),
});

export const imageCommentSchema = z.object({
  content: z.string().min(1).max(2000),
});

export const imageRatingSchema = z.object({
  rating: z.number().int().min(1).max(5),
});

// ============================================
// PRODUCT VALIDATIONS
// ============================================

export const productSchema = z.object({
  name: nameSchema,
  slug: slugSchema,
  description: descriptionSchema,
  shortDescription: shortDescriptionSchema,
  type: z.enum([
    "DIGITAL_PACKAGE",
    "PHYSICAL_PRINT",
    "ALBUM",
    "CANVAS",
    "FRAME",
    "USB_DRIVE",
    "PRESET_PACK",
    "LUT_PACK",
    "COURSE",
    "WORKSHOP",
    "SUBSCRIPTION",
    "GIFT_CARD",
  ]),
  basePrice: positivePriceSchema,
  compareAtPrice: priceSchema.optional(),
  costPrice: priceSchema.optional(),
  sku: z.string().max(50).optional(),
  barcode: z.string().max(50).optional(),
  trackInventory: z.boolean().default(false),
  inventoryCount: z.number().int().min(0).default(0),
  lowStockThreshold: z.number().int().min(0).default(5),
  weight: z.number().positive().optional(),
  dimensions: z.object({
    length: z.number().positive(),
    width: z.number().positive(),
    height: z.number().positive(),
  }).optional(),
  shippingClass: z.enum(["standard", "fragile", "oversized"]).optional(),
  digitalFiles: z.array(urlSchema).optional(),
  previewImages: z.array(urlSchema).optional(),
  coverImage: urlSchema,
  tags: z.array(z.string()).optional(),
  collections: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  isDigital: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  requiresShipping: z.boolean().default(true),
  taxable: z.boolean().default(true),
  taxCode: z.string().optional(),
});

export const productVariantSchema = z.object({
  name: nameSchema,
  sku: z.string().max(50).optional(),
  price: positivePriceSchema,
  compareAtPrice: priceSchema.optional(),
  costPrice: priceSchema.optional(),
  inventoryCount: z.number().int().min(0).default(0),
  weight: z.number().positive().optional(),
  dimensions: z.object({
    length: z.number().positive(),
    width: z.number().positive(),
    height: z.number().positive(),
  }).optional(),
  optionValues: z.record(z.string()),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const productImageSchema = z.object({
  url: urlSchema.refine((v) => v !== "", "Image URL is required"),
  alt: z.string().max(200).optional(),
  sortOrder: z.number().int().min(0).default(0),
  isCover: z.boolean().default(false),
});

// ============================================
// ORDER VALIDATIONS
// ============================================

export const createOrderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().cuid(),
    variantId: z.string().cuid().optional(),
    packageId: z.string().cuid().optional(),
    quantity: z.number().int().positive(),
    options: z.record(z.unknown()).optional(),
  })).min(1, "At least one item is required"),
  shippingAddress: addressSchema,
  billingAddress: addressSchema.optional(),
  shippingMethod: z.string().optional(),
  promoCode: z.string().max(50).optional(),
  notes: z.string().max(1000).optional(),
});

export const updateOrderSchema = z.object({
  status: z.enum([
    "PENDING",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "COMPLETED",
    "CANCELLED",
    "REFUNDED",
  ]).optional(),
  fulfillmentStatus: z.enum(["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "FAILED"]).optional(),
  trackingNumber: z.string().optional(),
  trackingUrl: z.string().url().optional(),
  notes: z.string().max(1000).optional(),
});

// ============================================
// PAYMENT VALIDATIONS
// ============================================

export const paymentIntentSchema = z.object({
  amount: positivePriceSchema,
  currency: z.string().length(3).default("USD"),
  type: z.enum(["DEPOSIT", "BALANCE", "FULL_PAYMENT", "ORDER", "SUBSCRIPTION", "GIFT_CARD"]),
  bookingId: z.string().cuid().optional(),
  orderId: z.string().cuid().optional(),
  subscriptionId: z.string().cuid().optional(),
  description: z.string().max(200).optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const refundSchema = z.object({
  paymentId: z.string().cuid(),
  amount: priceSchema.optional(),
  reason: z.enum(["duplicate", "fraudulent", "requested_by_customer", "expired_uncaptured_capture"]).optional(),
});

// ============================================
// SUBSCRIPTION VALIDATIONS
// ============================================

export const subscriptionPlanSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
  interval: z.enum(["month", "year"]),
  intervalCount: z.number().int().positive().default(1),
  price: positivePriceSchema,
  features: z.array(z.string()),
  maxSessionsPerPeriod: z.number().int().positive().optional(),
  discountPercent: percentageSchema.optional(),
  priorityBooking: z.boolean().default(false),
  galleryStorageGb: z.number().int().positive().optional(),
  isActive: z.boolean().default(true),
});

export const createSubscriptionSchema = z.object({
  planId: z.string().cuid(),
  paymentMethodId: z.string().min(1),
  trialDays: z.number().int().min(0).max(365).optional(),
});

// ============================================
// GIFT CARD VALIDATIONS
// ============================================

export const giftCardSchema = z.object({
  initialBalance: positivePriceSchema,
  recipientEmail: emailSchema.optional(),
  recipientName: nameSchema.optional(),
  message: z.string().max(1000).optional(),
  expiresAt: dateStringSchema.optional(),
});

export const redeemGiftCardSchema = z.object({
  code: z.string().min(1, "Gift card code is required"),
});

// ============================================
// COURSE VALIDATIONS
// ============================================

export const courseSchema = z.object({
  title: nameSchema,
  slug: slugSchema,
  description: descriptionSchema,
  shortDescription: shortDescriptionSchema,
  level: z.enum(["beginner", "intermediate", "advanced"]),
  durationMinutes: z.number().int().positive(),
  thumbnail: urlSchema,
  previewVideo: urlSchema,
  isFree: z.boolean().default(false),
  certificateEnabled: z.boolean().default(false),
  certificateTemplate: z.string().optional(),
});

export const courseModuleSchema = z.object({
  title: nameSchema,
  description: descriptionSchema,
  sortOrder: z.number().int().min(0).default(0),
  durationMinutes: z.number().int().positive(),
  isFree: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export const courseLessonSchema = z.object({
  title: nameSchema,
  description: descriptionSchema,
  videoUrl: urlSchema,
  videoDuration: z.number().int().positive().optional(),
  content: z.string().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isFree: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  resources: z.array(z.object({
    title: nameSchema,
    type: z.enum(["PDF", "ZIP", "LINK", "PRESET", "LUT"]),
    url: urlSchema.refine((v) => v !== "", "Resource URL is required"),
    filesize: z.number().int().positive().optional(),
    isDownloadable: z.boolean().default(true),
  })).optional(),
});

// ============================================
// CONTENT VALIDATIONS (TinaCMS)
// ============================================

export const blogPostSchema = z.object({
  slug: slugSchema,
  title: nameSchema,
  excerpt: z.string().max(500).optional(),
  content: z.string().min(1, "Content is required"),
  coverImage: urlSchema,
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  publishedAt: dateStringSchema.optional(),
  tags: z.array(z.string()).optional(),
  categories: z.array(z.string()).optional(),
  seoTitle: z.string().max(60).optional(),
  seoDescription: z.string().max(160).optional(),
  seoKeywords: z.array(z.string()).optional(),
  ogImage: urlSchema,
});

export const portfolioItemSchema = z.object({
  title: nameSchema,
  category: z.nativeEnum(SessionType),
  photographerId: z.string().cuid(),
  coverImage: urlSchema.refine((v) => v !== "", "Cover image is required"),
  galleryImages: z.array(urlSchema).min(1, "At least one gallery image required"),
  description: descriptionSchema,
  date: dateOnlySchema,
  featured: z.boolean().default(false),
  seoTitle: z.string().max(60).optional(),
  seoDescription: z.string().max(160).optional(),
});

export const teamMemberSchema = z.object({
  name: nameSchema,
  role: nameSchema,
  bio: descriptionSchema,
  shortBio: z.string().max(300).optional(),
  avatar: urlSchema.refine((v) => v !== "", "Avatar is required"),
  specialties: z.array(z.nativeEnum(SessionType)).optional(),
  experienceYears: z.number().int().min(0).max(100).optional(),
  socialLinks: z.record(urlSchema).optional(),
  order: z.number().int().min(0).default(0),
});

export const testimonialSchema = z.object({
  clientName: nameSchema,
  role: z.string().max(100).optional(),
  content: z.string().min(10).max(3000),
  rating: z.number().int().min(1).max(5),
  image: urlSchema.optional(),
  sessionType: z.nativeEnum(SessionType).optional(),
  photographerId: z.string().cuid().optional(),
  featured: z.boolean().default(false),
});

// ============================================
// SETTINGS VALIDATIONS
// ============================================

export const studioSettingsSchema = z.object({
  studioName: nameSchema,
  studioTagline: z.string().max(200).optional(),
  studioEmail: emailSchema,
  studioPhone: phoneSchema.optional(),
  studioAddress: z.object({
    line1: z.string(),
    line2: z.string().optional(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string().length(2),
  }).optional(),
  timezone: timezoneSchema,
  currency: z.string().length(3).default("USD"),
  dateFormat: z.string().default("MM/DD/YYYY"),
  timeFormat: z.enum(["12h", "24h"]).default("12h"),
  defaultLanguage: z.string().length(2).default("en"),
  supportedLanguages: z.array(z.string().length(2)).default(["en"]),
  
  bookingEnabled: z.boolean().default(true),
  minBookingNotice: z.number().int().min(0).max(8760).default(24), // hours
  maxBookingWindow: z.number().int().min(1).max(1095).default(365), // days
  depositRequired: z.boolean().default(true),
  defaultDepositPct: percentageSchema.default(25),
  cancellationPolicy: z.string().max(5000).optional(),
  reschedulePolicy: z.string().max(5000).optional(),
  
  defaultWatermark: z.string().max(100).optional(),
  watermarkOpacity: z.number().int().min(0).max(100).default(30),
  watermarkPosition: z.enum(["top-left", "top-right", "bottom-left", "bottom-right", "center"]).default("center"),
  
  defaultGalleryExpiryDays: z.number().int().min(1).max(365).default(30),
  galleryDownloadDefault: z.boolean().default(true),
  
  shopEnabled: z.boolean().default(true),
  taxIncluded: z.boolean().default(false),
  taxRate: z.number().min(0).max(1).default(0),
  freeShippingThreshold: priceSchema.optional(),
  
  stripeConnectEnabled: z.boolean().default(false),
  calComEnabled: z.boolean().default(false),
  printfulEnabled: z.boolean().default(false),
  
  gaMeasurementId: z.string().optional(),
  gtmContainerId: z.string().optional(),
  facebookPixelId: z.string().optional(),
  tiktokPixelId: z.string().optional(),
  
  maintenanceMode: z.boolean().default(false),
  maintenanceMessage: z.string().max(1000).optional(),
});

export const emailTemplateSchema = z.object({
  name: z.string().min(1).max(100),
  subject: z.string().min(1).max(200),
  htmlContent: z.string().min(1),
  textContent: z.string().optional(),
  variables: z.array(z.string()).default([]),
  isActive: z.boolean().default(true),
});

// ============================================
// SEARCH & FILTER VALIDATIONS
// ============================================

export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const searchSchema = paginationSchema.extend({
  query: z.string().max(200).optional(),
  filters: z.record(z.unknown()).optional(),
});

// ============================================
// WEBHOOK VALIDATIONS
// ============================================

export const stripeWebhookSchema = z.object({
  id: z.string(),
  type: z.string(),
  data: z.object({
    object: z.record(z.unknown()),
  }),
  created: z.number(),
});

export const calWebhookSchema = z.object({
  triggerEvent: z.string(),
  payload: z.record(z.unknown()),
  createdAt: z.string().datetime(),
});

// ============================================
// TYPE EXPORTS
// ============================================

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type MagicLinkInput = z.infer<typeof magicLinkSchema>;
export type VerifyMagicLinkInput = z.infer<typeof verifyMagicLinkSchema>;

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UpdateClientProfileInput = z.infer<typeof updateClientProfileSchema>;
export type AddressInput = z.infer<typeof addressSchema>;

export type PhotographerProfileInput = z.infer<typeof photographerProfileSchema>;
export type AvailabilityInput = z.infer<typeof availabilitySchema>;
export type BlockedTimeInput = z.infer<typeof blockedTimeSchema>;

export type PackageInput = z.infer<typeof packageSchema>;
export type PackageAddOnInput = z.infer<typeof packageAddOnSchema>;

export type BookingInput = z.infer<typeof bookingSchema>;
export type BookingUpdateInput = z.infer<typeof bookingUpdateSchema>;
export type RescheduleInput = z.infer<typeof rescheduleSchema>;
export type CancelBookingInput = z.infer<typeof cancelBookingSchema>;

export type ContractInput = z.infer<typeof contractSchema>;
export type SignContractInput = z.infer<typeof signContractSchema>;

export type GalleryInput = z.infer<typeof gallerySchema>;
export type GalleryUpdateInput = z.infer<typeof galleryUpdateSchema>;
export type GalleryShareInput = z.infer<typeof galleryShareSchema>;
export type ImageCommentInput = z.infer<typeof imageCommentSchema>;
export type ImageRatingInput = z.infer<typeof imageRatingSchema>;

export type ProductInput = z.infer<typeof productSchema>;
export type ProductVariantInput = z.infer<typeof productVariantSchema>;
export type ProductImageInput = z.infer<typeof productImageSchema>;

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;

export type PaymentIntentInput = z.infer<typeof paymentIntentSchema>;
export type RefundInput = z.infer<typeof refundSchema>;

export type SubscriptionPlanInput = z.infer<typeof subscriptionPlanSchema>;
export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;

export type GiftCardInput = z.infer<typeof giftCardSchema>;
export type RedeemGiftCardInput = z.infer<typeof redeemGiftCardSchema>;

export type CourseInput = z.infer<typeof courseSchema>;
export type CourseModuleInput = z.infer<typeof courseModuleSchema>;
export type CourseLessonInput = z.infer<typeof courseLessonSchema>;

export type BlogPostInput = z.infer<typeof blogPostSchema>;
export type PortfolioItemInput = z.infer<typeof portfolioItemSchema>;
export type TeamMemberInput = z.infer<typeof teamMemberSchema>;
export type TestimonialInput = z.infer<typeof testimonialSchema>;

export type StudioSettingsInput = z.infer<typeof studioSettingsSchema>;
export type EmailTemplateInput = z.infer<typeof emailTemplateSchema>;

export type PaginationInput = z.infer<typeof paginationSchema>;
export type SearchInput = z.infer<typeof searchSchema>;