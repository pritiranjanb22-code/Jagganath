// ============================================
// APP CONSTANTS
// ============================================

export const APP_NAME = "Studio";
export const APP_DESCRIPTION = "Professional Photography & Videography Studio";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const APP_EMAIL = process.env.NEXT_PUBLIC_APP_EMAIL || "hello@studio.com";

export const STUDIO_DEFAULTS = {
  name: "Studio 2.0",
  tagline: "Studio 2.0",
  timezone: "UTC",
  currency: "USD",
  dateFormat: "MM/DD/YYYY",
  timeFormat: "12h",
  defaultLanguage: "en",
  supportedLanguages: ["en", "es", "fr"],
} as const;

// ============================================
// ROLES & PERMISSIONS
// ============================================

export const USER_ROLES = {
  ADMIN: "ADMIN",
  PHOTOGRAPHER: "PHOTOGRAPHER",
  CLIENT: "CLIENT",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const ROLE_HIERARCHY = {
  [USER_ROLES.ADMIN]: 3,
  [USER_ROLES.PHOTOGRAPHER]: 2,
  [USER_ROLES.CLIENT]: 1,
} as const;

export const PERMISSIONS = {
  // Admin permissions
  MANAGE_USERS: "manage:users",
  MANAGE_SETTINGS: "manage:settings",
  VIEW_ANALYTICS: "view:analytics",
  MANAGE_CONTENT: "manage:content",
  MANAGE_INTEGRATIONS: "manage:integrations",
  
  // Photographer permissions
  MANAGE_OWN_BOOKINGS: "manage:own_bookings",
  MANAGE_OWN_GALLERIES: "manage:own_galleries",
  MANAGE_OWN_PRODUCTS: "manage:own_products",
  MANAGE_OWN_COURSES: "manage:own_courses",
  VIEW_OWN_ANALYTICS: "view:own_analytics",
  MANAGE_OWN_AVAILABILITY: "manage:own_availability",
  MANAGE_OWN_PROFILE: "manage:own_profile",
  
  // Client permissions
  VIEW_OWN_BOOKINGS: "view:own_bookings",
  VIEW_OWN_GALLERIES: "view:own_galleries",
  VIEW_OWN_ORDERS: "view:own_orders",
  MANAGE_OWN_ADDRESSES: "manage:own_addresses",
  
  // Shared
  PURCHASE_PRODUCTS: "purchase:products",
  BOOK_SESSIONS: "book:sessions",
} as const;

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [USER_ROLES.ADMIN]: Object.values(PERMISSIONS),
  [USER_ROLES.PHOTOGRAPHER]: [
    PERMISSIONS.MANAGE_OWN_BOOKINGS,
    PERMISSIONS.MANAGE_OWN_GALLERIES,
    PERMISSIONS.MANAGE_OWN_PRODUCTS,
    PERMISSIONS.MANAGE_OWN_COURSES,
    PERMISSIONS.VIEW_OWN_ANALYTICS,
    PERMISSIONS.MANAGE_OWN_AVAILABILITY,
    PERMISSIONS.MANAGE_OWN_PROFILE,
    PERMISSIONS.PURCHASE_PRODUCTS,
    PERMISSIONS.BOOK_SESSIONS,
  ],
  [USER_ROLES.CLIENT]: [
    PERMISSIONS.VIEW_OWN_BOOKINGS,
    PERMISSIONS.VIEW_OWN_GALLERIES,
    PERMISSIONS.VIEW_OWN_ORDERS,
    PERMISSIONS.MANAGE_OWN_PROFILE,
    PERMISSIONS.MANAGE_OWN_ADDRESSES,
    PERMISSIONS.PURCHASE_PRODUCTS,
    PERMISSIONS.BOOK_SESSIONS,
  ],
};

// ============================================
// SESSION TYPES
// ============================================

export const SESSION_TYPES = {
  WEDDING: { label: "Wedding", icon: "💍", defaultDuration: 480, defaultPrice: 3000, color: "rose" },
  PORTRAIT: { label: "Portrait", icon: "👤", defaultDuration: 90, defaultPrice: 300, color: "blue" },
  COMMERCIAL: { label: "Commercial", icon: "🏢", defaultDuration: 360, defaultPrice: 1500, color: "purple" },
  EVENT: { label: "Event", icon: "🎉", defaultDuration: 180, defaultPrice: 500, color: "orange" },
  ENGAGEMENT: { label: "Engagement", icon: "💑", defaultDuration: 60, defaultPrice: 500, color: "pink" },
  FAMILY: { label: "Family", icon: "👨‍👩‍👧‍👦", defaultDuration: 90, defaultPrice: 400, color: "green" },
  MATERNITY: { label: "Maternity", icon: "🤰", defaultDuration: 60, defaultPrice: 400, color: "emerald" },
  NEWBORN: { label: "Newborn", icon: "👶", defaultDuration: 120, defaultPrice: 500, color: "amber" },
  HEADSHOT: { label: "Headshot", icon: "🎭", defaultDuration: 30, defaultPrice: 200, color: "indigo" },
  REAL_ESTATE: { label: "Real Estate", icon: "🏠", defaultDuration: 120, defaultPrice: 1000, color: "teal" },
  PRODUCT: { label: "Product", icon: "📦", defaultDuration: 180, defaultPrice: 1000, color: "cyan" },
  OTHER: { label: "Other", icon: "📷", defaultDuration: 60, defaultPrice: 200, color: "gray" },
} as const;

export type SessionType = keyof typeof SESSION_TYPES;

export const SESSION_TYPE_OPTIONS = Object.entries(SESSION_TYPES).map(([value, data]) => ({
  value,
  label: data.label,
  icon: data.icon,
  defaultDuration: data.defaultDuration,
  defaultPrice: data.defaultPrice,
  color: data.color,
}));

// ============================================
// BOOKING STATUSES
// ============================================

export const BOOKING_STATUS = {
  INQUIRY: { label: "Inquiry", color: "gray", icon: "💬" },
  QUOTED: { label: "Quoted", color: "blue", icon: "📋" },
  BOOKED: { label: "Booked", color: "yellow", icon: "📅" },
  CONFIRMED: { label: "Confirmed", color: "green", icon: "✅" },
  IN_PROGRESS: { label: "In Progress", color: "blue", icon: "📸" },
  COMPLETED: { label: "Completed", color: "green", icon: "✓" },
  DELIVERED: { label: "Delivered", color: "purple", icon: "📦" },
  ARCHIVED: { label: "Archived", color: "gray", icon: "📦" },
  CANCELLED: { label: "Cancelled", color: "red", icon: "❌" },
} as const;

export type BookingStatus = keyof typeof BOOKING_STATUS;

export const BOOKING_STATUS_OPTIONS = Object.entries(BOOKING_STATUS).map(([value, data]) => ({
  value,
  ...data,
}));

export const BOOKING_PAYMENT_STATUS = {
  PENDING: { label: "Pending", color: "yellow" },
  PROCESSING: { label: "Processing", color: "blue" },
  SUCCEEDED: { label: "Paid", color: "green" },
  FAILED: { label: "Failed", color: "red" },
  REFUNDED: { label: "Refunded", color: "purple" },
  PARTIALLY_REFUNDED: { label: "Partially Refunded", color: "orange" },
  CANCELLED: { label: "Cancelled", color: "gray" },
} as const;

// ============================================
// ORDER STATUSES
// ============================================

export const ORDER_STATUS = {
  PENDING: { label: "Pending", color: "yellow" },
  CONFIRMED: { label: "Confirmed", color: "blue" },
  PROCESSING: { label: "Processing", color: "blue" },
  SHIPPED: { label: "Shipped", color: "indigo" },
  DELIVERED: { label: "Delivered", color: "green" },
  COMPLETED: { label: "Completed", color: "green" },
  CANCELLED: { label: "Cancelled", color: "red" },
  REFUNDED: { label: "Refunded", color: "purple" },
} as const;

export const FULFILLMENT_STATUS = {
  PENDING: { label: "Pending", color: "yellow" },
  PROCESSING: { label: "Processing", color: "blue" },
  SHIPPED: { label: "Shipped", color: "indigo" },
  DELIVERED: { label: "Delivered", color: "green" },
  FAILED: { label: "Failed", color: "red" },
} as const;

// ============================================
// PRODUCT TYPES
// ============================================

export const PRODUCT_TYPES = {
  DIGITAL_PACKAGE: { label: "Digital Package", icon: "💾", requiresShipping: false },
  PHYSICAL_PRINT: { label: "Physical Print", icon: "🖼️", requiresShipping: true },
  ALBUM: { label: "Album", icon: "📖", requiresShipping: true },
  CANVAS: { label: "Canvas", icon: "🎨", requiresShipping: true },
  FRAME: { label: "Frame", icon: "🖼️", requiresShipping: true },
  USB_DRIVE: { label: "USB Drive", icon: "💾", requiresShipping: true },
  PRESET_PACK: { label: "Preset Pack", icon: "✨", requiresShipping: false },
  LUT_PACK: { label: "LUT Pack", icon: "🎬", requiresShipping: false },
  COURSE: { label: "Course", icon: "🎓", requiresShipping: false },
  WORKSHOP: { label: "Workshop", icon: "🛠️", requiresShipping: false },
  SUBSCRIPTION: { label: "Subscription", icon: "🔄", requiresShipping: false },
  GIFT_CARD: { label: "Gift Card", icon: "🎁", requiresShipping: false },
} as const;

export type ProductType = keyof typeof PRODUCT_TYPES;

export const PRODUCT_TYPE_OPTIONS = Object.entries(PRODUCT_TYPES).map(([value, data]) => ({
  value,
  ...data,
}));

// ============================================
// PACKAGE TYPES
// ============================================

export interface PackageAddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  type: string;
  isRequired: boolean;
  maxQuantity: number;
  sortOrder: number;
}

export interface PackageWithAddOns {
  id: string;
  photographerId: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string | null;
  sessionType: string;
  durationMinutes: number;
  basePrice: number;
  depositType: "PERCENTAGE" | "FIXED";
  depositValue: number;
  includes: string[];
  excludes: string[];
  maxAttendees: number | null;
  deliveryTimeDays: number;
  revisionsIncluded: number;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  coverImage: string | null;
  galleryImages: string[];
  addOns: PackageAddOn[];
  createdAt: string;
  updatedAt: string;
}

// ============================================
// GALLERY STATUSES
// ============================================

export const GALLERY_STATUS = {
  DRAFT: { label: "Draft", color: "gray" },
  ACTIVE: { label: "Active", color: "green" },
  EXPIRED: { label: "Expired", color: "orange" },
  ARCHIVED: { label: "Archived", color: "gray" },
} as const;

export const GALLERY_PERMISSIONS = [
  "view",
  "download",
  "comment",
  "favorite",
  "rate",
] as const;

export type GalleryPermission = (typeof GALLERY_PERMISSIONS)[number];

// ============================================
// CONTRACT STATUSES
// ============================================

export const CONTRACT_STATUS = {
  DRAFT: { label: "Draft", color: "gray" },
  SENT: { label: "Sent", color: "blue" },
  VIEWED: { label: "Viewed", color: "blue" },
  SIGNED: { label: "Signed", color: "green" },
  DECLINED: { label: "Declined", color: "red" },
  EXPIRED: { label: "Expired", color: "orange" },
} as const;

// ============================================
// INVOICE STATUSES
// ============================================

export const INVOICE_STATUS = {
  DRAFT: { label: "Draft", color: "gray" },
  SENT: { label: "Sent", color: "blue" },
  PAID: { label: "Paid", color: "green" },
  OVERDUE: { label: "Overdue", color: "red" },
  VOID: { label: "Void", color: "gray" },
  REFUNDED: { label: "Refunded", color: "purple" },
} as const;

// ============================================
// SUBSCRIPTION STATUSES
// ============================================

export const SUBSCRIPTION_STATUS = {
  ACTIVE: { label: "Active", color: "green" },
  PAST_DUE: { label: "Past Due", color: "orange" },
  CANCELLED: { label: "Cancelled", color: "red" },
  PAUSED: { label: "Paused", color: "yellow" },
  TRIALING: { label: "Trialing", color: "blue" },
  INCOMPLETE: { label: "Incomplete", color: "gray" },
} as const;

// ============================================
// NOTIFICATION TYPES
// ============================================

export const NOTIFICATION_TYPES = {
  BOOKING_CONFIRMATION: { label: "Booking Confirmation", icon: "📅", color: "green" },
  BOOKING_REMINDER: { label: "Booking Reminder", icon: "⏰", color: "yellow" },
  BOOKING_RESCHEDULED: { label: "Booking Rescheduled", icon: "🔄", color: "blue" },
  BOOKING_CANCELLED: { label: "Booking Cancelled", icon: "❌", color: "red" },
  PAYMENT_RECEIVED: { label: "Payment Received", icon: "💰", color: "green" },
  PAYMENT_FAILED: { label: "Payment Failed", icon: "⚠️", color: "red" },
  GALLERY_READY: { label: "Gallery Ready", icon: "🖼️", color: "purple" },
  GALLERY_EXPIRING: { label: "Gallery Expiring", icon: "⏳", color: "orange" },
  DELIVERY_READY: { label: "Delivery Ready", icon: "📦", color: "green" },
  CONTRACT_SENT: { label: "Contract Sent", icon: "📝", color: "blue" },
  CONTRACT_SIGNED: { label: "Contract Signed", icon: "✍️", color: "green" },
  INVOICE_SENT: { label: "Invoice Sent", icon: "🧾", color: "blue" },
  INVOICE_OVERDUE: { label: "Invoice Overdue", icon: "⚠️", color: "red" },
  REVIEW_REQUEST: { label: "Review Request", icon: "⭐", color: "yellow" },
  GENERAL: { label: "General", icon: "📢", color: "gray" },
} as const;

export type NotificationType = keyof typeof NOTIFICATION_TYPES;

// ============================================
// EMAIL TEMPLATES
// ============================================

export const EMAIL_TEMPLATES = [
  "booking-confirmation",
  "deposit-received",
  "booking-reminder-48h",
  "booking-reminder-24h",
  "gallery-ready",
  "gallery-expiring-7d",
  "gallery-expiring-1d",
  "delivery-complete",
  "contract-sent",
  "contract-signed",
  "invoice-sent",
  "invoice-overdue",
  "payment-failed",
  "review-request",
  "subscription-renewal",
  "subscription-cancelled",
  "gift-card-purchased",
  "gift-card-received",
  "order-confirmation",
  "order-shipped",
  "course-enrollment",
  "welcome",
] as const;

export type EmailTemplate = (typeof EMAIL_TEMPLATES)[number];

// ============================================
// TIMELINE EVENT TYPES
// ============================================

export const TIMELINE_EVENTS = [
  "BOOKED",
  "DEPOSIT_PAID",
  "CONTRACT_SENT",
  "CONTRACT_SIGNED",
  "SHOOT_DAY",
  "EDITING_STARTED",
  "EDITING_COMPLETE",
  "REVIEW_READY",
  "DELIVERED",
  "ARCHIVED",
] as const;

export type TimelineEvent = (typeof TIMELINE_EVENTS)[number];

export const TIMELINE_EVENT_LABELS: Record<TimelineEvent, string> = {
  BOOKED: "Booking Confirmed",
  DEPOSIT_PAID: "Deposit Received",
  CONTRACT_SENT: "Contract Sent",
  CONTRACT_SIGNED: "Contract Signed",
  SHOOT_DAY: "Session Day",
  EDITING_STARTED: "Editing Started",
  EDITING_COMPLETE: "Editing Complete",
  REVIEW_READY: "Gallery Ready for Review",
  DELIVERED: "Files Delivered",
  ARCHIVED: "Project Archived",
};

// ============================================
// PAYMENT TYPES
// ============================================

export const PAYMENT_TYPES = [
  "DEPOSIT",
  "BALANCE",
  "FULL_PAYMENT",
  "REFUND",
  "SUBSCRIPTION",
  "ORDER",
  "GIFT_CARD",
] as const;

export type PaymentType = (typeof PAYMENT_TYPES)[number];

// ============================================
// SHIPPING
// ============================================

export const SHIPPING_CLASSES = ["standard", "fragile", "oversized"] as const;

export const SHIPPING_CARRIERS = ["USPS", "UPS", "FedEx", "DHL"] as const;

// ============================================
// FILE UPLOAD
// ============================================

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/tiff",
] as const;

export const ALLOWED_VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-msvideo",
] as const;

export const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
] as const;

export const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB
export const MAX_IMAGE_SIZE = 50 * 1024 * 1024; // 50MB
export const MAX_VIDEO_SIZE = 500 * 1024 * 1024; // 500MB

export const IMAGE_OPTIMIZATION_SIZES = [320, 640, 960, 1280, 1920, 2560, 3840] as const;

// ============================================
// PAGINATION
// ============================================

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
export const ADMIN_PAGE_SIZE = 25;

// ============================================
// CACHE TAGS
// ============================================

export const CACHE_TAGS = {
  USER: "user",
  BOOKING: "booking",
  ORDER: "order",
  PRODUCT: "product",
  GALLERY: "gallery",
  CONTRACT: "contract",
  INVOICE: "invoice",
  SUBSCRIPTION: "subscription",
  COURSE: "course",
  PORTFOLIO: "portfolio",
  BLOG: "blog",
  TEAM: "team",
  SETTINGS: "settings",
  ANALYTICS: "analytics",
} as const;

// ============================================
// REVALIDATION TIMES (seconds)
// ============================================

export const REVALIDATE = {
  PORTFOLIO: 3600, // 1 hour
  BLOG: 3600,
  PRODUCT: 300, // 5 minutes
  SETTINGS: 600, // 10 minutes
  AVAILABILITY: 60, // 1 minute
  BOOKING: 30, // 30 seconds
} as const;

// ============================================
// EXPIRY DEFAULTS (days)
// ============================================

export const EXPIRY_DEFAULTS = {
  GALLERY: 30,
  GALLERY_SHARE: 7,
  DOWNLOAD_LINK: 7,
  CONTRACT: 14,
  INVOICE: 30,
  QUOTE: 30,
  GIFT_CARD: 365,
  MAGIC_LINK: 1, // 24 hours
  PASSWORD_RESET: 1,
  EMAIL_VERIFICATION: 1,
  SESSION_TOKEN: 30,
} as const;

// ============================================
// CURRENCY
// ============================================

export const SUPPORTED_CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
] as const;

// ============================================
// COUNTRIES (common)
// ============================================

export const COMMON_COUNTRIES = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "ES", name: "Spain" },
  { code: "IT", name: "Italy" },
  { code: "NL", name: "Netherlands" },
  { code: "JP", name: "Japan" },
] as const;

// ============================================
// TIMEZONES (common)
// ============================================

export const COMMON_TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Anchorage",
  "Pacific/Honolulu",
  "America/Toronto",
  "America/Vancouver",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Rome",
  "Europe/Madrid",
  "Asia/Tokyo",
  "Asia/Shanghai",
  "Asia/Singapore",
  "Australia/Sydney",
  "Australia/Melbourne",
  "Pacific/Auckland",
] as const;

// ============================================
// SEO DEFAULTS
// ============================================

export const SEO_DEFAULTS = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
  ogImage: "/og-default.jpg",
  twitterHandle: "@studio",
  canonical: APP_URL,
} as const;

// ============================================
// ROUTES
// ============================================

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  VERIFY_EMAIL: "/verify-email",
  
  // Public
  PORTFOLIO: "/portfolio",
  PORTFOLIO_DETAIL: (slug: string) => `/portfolio/${slug}`,
  SERVICES: "/services",
  SHOP: "/shop",
  SHOP_CATEGORY: (category: string) => `/shop/${category}`,
  PRODUCT_DETAIL: (slug: string) => `/shop/p/${slug}`,
  BLOG: "/blog",
  BLOG_POST: (slug: string) => `/blog/${slug}`,
  ABOUT: "/about",
  CONTACT: "/contact",
  FAQ: "/faq",
  
  // Booking
  BOOK: "/book",
  BOOK_CONFIRMED: (id: string) => `/book/confirmed/${id}`,
  
  // Client Portal
  CLIENT_DASHBOARD: "/client",
  CLIENT_SESSIONS: "/client/sessions",
  CLIENT_SESSION: (id: string) => `/client/sessions/${id}`,
  CLIENT_GALLERIES: "/client/galleries",
  CLIENT_GALLERY: (slug: string) => `/client/galleries/${slug}`,
  CLIENT_GALLERY_DOWNLOAD: (slug: string) => `/client/galleries/${slug}/download`,
  CLIENT_ORDERS: "/client/orders",
  CLIENT_ORDER: (id: string) => `/client/orders/${id}`,
  CLIENT_CONTRACTS: "/client/contracts",
  CLIENT_INVOICES: "/client/invoices",
  CLIENT_PROFILE: "/client/profile",
  CLIENT_SETTINGS: "/client/settings",
  
  // Photographer Dashboard
  PHOTOGRAPHER_DASHBOARD: "/photographer",
  PHOTOGRAPHER_BOOKINGS: "/photographer/bookings",
  PHOTOGRAPHER_GALLERIES: "/photographer/galleries",
  PHOTOGRAPHER_CLIENTS: "/photographer/clients",
  PHOTOGRAPHER_PRODUCTS: "/photographer/products",
  PHOTOGRAPHER_COURSES: "/photographer/courses",
  PHOTOGRAPHER_AVAILABILITY: "/photographer/availability",
  PHOTOGRAPHER_EARNINGS: "/photographer/earnings",
  PHOTOGRAPHER_PROFILE: "/photographer/profile",
  
  // Admin
  ADMIN_DASHBOARD: "/admin",
  ADMIN_BOOKINGS: "/admin/bookings",
  ADMIN_CLIENTS: "/admin/clients",
  ADMIN_GALLERIES: "/admin/galleries",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_COURSES: "/admin/courses",
  ADMIN_CONTENT: "/admin/content",
  ADMIN_ANALYTICS: "/admin/analytics",
  ADMIN_SETTINGS: "/admin/settings",
  ADMIN_TEAM: "/admin/team",
  
  // API
  API_AUTH: "/api/auth",
  API_BOOKINGS: "/api/bookings",
  API_ORDERS: "/api/orders",
  API_GALLERIES: "/api/galleries",
  API_PAYMENTS: "/api/payments",
  API_WEBHOOKS: "/api/webhooks",
  API_UPLOAD: "/api/upload",
} as const;

// ============================================
// QUERY KEYS (for React Query / SWR)
// ============================================

export const QUERY_KEYS = {
  USER: "user",
  BOOKINGS: "bookings",
  BOOKING: "booking",
  ORDERS: "orders",
  ORDER: "order",
  PRODUCTS: "products",
  PRODUCT: "product",
  GALLERIES: "galleries",
  GALLERY: "gallery",
  CONTRACTS: "contracts",
  CONTRACT: "contract",
  INVOICES: "invoices",
  INVOICE: "invoice",
  SUBSCRIPTIONS: "subscriptions",
  SUBSCRIPTION: "subscription",
  COURSES: "courses",
  COURSE: "course",
  PORTFOLIO: "portfolio",
  BLOG: "blog",
  TEAM: "team",
  SETTINGS: "settings",
  ANALYTICS: "analytics",
  AVAILABILITY: "availability",
  NOTIFICATIONS: "notifications",
} as const;