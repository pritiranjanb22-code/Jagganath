# Studio Web App - Project Specification

**Version:** 1.0  
**Last Updated:** 2026-01-15  
**Status:** Draft  

---

## 1. Project Overview

### 1.1 Purpose
A comprehensive web application for a photography/videography studio that handles portfolio showcase, client booking, e-commerce (digital/physical products, courses, subscriptions), client portal (proofing, delivery, project tracking), and admin management.

### 1.2 Target Audience
- **Primary:** Potential clients booking photography/videography sessions
- **Secondary:** Existing clients managing projects, proofing galleries, downloading files
- **Tertiary:** Studio administrators and photographers managing bookings, orders, content

### 1.3 Key Value Propositions
- Seamless end-to-end booking experience with real-time availability
- Professional client portal for proofing and delivery
- Integrated e-commerce for prints, presets, courses, and subscriptions
- Automated workflows reducing admin overhead
- Mobile-first, accessible, performant

---

## 2. Technical Architecture

### 2.1 Technology Stack

| Layer | Technology | Version | Rationale |
|-------|------------|---------|-----------|
| **Framework** | Next.js (App Router) | 15.x | SSR/ISR, Server Actions, Image Optimization, Edge Runtime |
| **Language** | TypeScript | 5.6 | Type safety for complex business logic |
| **Styling** | Tailwind CSS + shadcn/ui | 3.4 / latest | Rapid development, accessible components, design system |
| **Database** | PostgreSQL + Prisma ORM | 16 / 5.22 | Relational integrity, type-safe queries, migrations |
| **Authentication** | NextAuth.js (Auth.js) | 5.x (beta) | Multiple providers, role-based access, secure sessions |
| **Payments** | Stripe | 17.x | Subscriptions, Connect, webhooks, PCI compliance |
| **CMS** | TinaCMS | 2.x | Git-based, visual editing, markdown/MDX support |
| **File Storage** | UploadThing / S3 / R2 | 7.x | Direct uploads, signed URLs, CDN delivery |
| **Email** | Resend + React Email | 4.x / 3.x | Transactional emails, React-based templates |
| **Calendar** | Cal.com / Nylas | latest | Multi-calendar sync, availability management |
| **Video** | Mux / Cloudflare Stream | latest | Course video hosting, adaptive streaming |
| **Hosting** | Vercel | - | Native Next.js support, edge functions, preview deployments |
| **Testing** | Vitest + Playwright | 2.x / 1.47 | Unit, integration, E2E testing |
| **Analytics** | Vercel Analytics + GA4 | - | Privacy-friendly, real-time insights |

### 2.2 Project Structure

```
studio-web-app/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Auth routes (login, register, password reset)
│   │   ├── (public)/         # Public marketing pages
│   │   │   ├── portfolio/
│   │   │   ├── services/
│   │   │   ├── shop/
│   │   │   ├── blog/
│   │   │   └── contact/
│   │   ├── (dashboard)/      # Protected dashboard routes
│   │   │   ├── client/       # Client portal
│   │   │   ├── photographer/ # Photographer dashboard
│   │   │   └── admin/        # Admin panel
│   │   ├── api/              # API routes & Server Actions
│   │   │   ├── auth/
│   │   │   ├── bookings/
│   │   │   ├── orders/
│   │   │   ├── galleries/
│   │   │   ├── payments/
│   │   │   ├── webhooks/
│   │   │   └── uploadthing/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── providers.tsx
│   ├── components/
│   │   ├── ui/               # Base UI components (shadcn/ui)
│   │   ├── forms/            # Form components
│   │   ├── booking/          # Booking-specific components
│   │   ├── shop/             # Shop/product components
│   │   ├── portal/           # Client portal components
│   │   ├── admin/            # Admin dashboard components
│   │   ├── layout/           # Layout components (header, footer, sidebar)
│   │   └── providers/        # Context providers
│   ├── lib/
│   │   ├── auth.ts           # NextAuth configuration
│   │   ├── prisma.ts         # Prisma client singleton
│   │   ├── stripe.ts         # Stripe configuration
│   │   ├── uploadthing.ts    # UploadThing configuration
│   │   ├── email.ts          # Resend/React Email setup
│   │   ├── calendar.ts       # Cal.com/Nylas integration
│   │   ├── utils.ts          # Utility functions
│   │   ├── validations/      # Zod schemas
│   │   └── constants/        # App constants
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript types
│   └── styles/               # Global styles, Tailwind config
├── prisma/
│   ├── schema.prisma         # Database schema
│   ├── seed.ts               # Database seeding
│   └── migrations/
├── public/                   # Static assets
├── docs/                     # Documentation
├── wireframes/               # Wireframe documentation
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example
├── .env.local
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

### 2.3 Database Design Principles

- **Normalized** for data integrity (3NF)
- **Soft deletes** via status fields instead of hard deletes
- **Audit trails** for critical operations
- **Indexes** on all foreign keys and query predicates
- **JSON columns** for flexible metadata
- **Decimal** for all monetary values (never float)

---

## 3. Functional Requirements

### 3.1 Public Website (Marketing & Portfolio)

#### 3.1.1 Home Page
- Hero section with video background or image carousel
- Value proposition, featured work preview
- Testimonials carousel (auto-rotating, pause on hover)
- CTA buttons: "Book a Session", "View Portfolio", "Shop"
- Trust indicators: years in business, clients served, awards
- Newsletter signup with lead magnet

#### 3.1.2 Portfolio Gallery
- Masonry/grid layout with infinite scroll
- Filter by: Category (Weddings, Portraits, Commercial, Events), Photographer, Year
- Lightbox with keyboard navigation, fullscreen, download (if permitted)
- Video support with autoplay muted, hover to play
- SEO: Structured data (ImageObject), dynamic sitemap
- TinaCMS inline editing for admins

#### 3.1.3 Services & Pricing
- Package comparison table (responsive, mobile cards)
- Each package: name, price, duration, inclusions, exclusions, best for
- FAQ accordion (schema.org FAQPage)
- "Custom Quote" CTA for non-standard requests
- Photographer assignment logic

#### 3.1.4 Shop
- Product grid with filters: Type, Price, Collection, Tags
- Product detail page: gallery, variants, description, reviews, related products
- Cart drawer (slide-in), persistent across pages
- Checkout: guest or account, address autocomplete, shipping options
- Digital delivery: instant download links, license keys
- Subscription management portal link

#### 3.1.5 Blog/Resources
- Article list with categories, tags, author, reading time
- MDX support for rich content (embeds, code blocks, custom components)
- SEO: Open Graph, Twitter Cards, JSON-LD Article schema
- Related posts, newsletter signup, social sharing
- TinaCMS visual editing

#### 3.1.6 Contact & Lead Generation
- Multi-step quote form (progressive disclosure)
- Fields: Session type, date range, location, budget, details
- reCAPTCHA v3 / Turnstile
- Auto-reply with booking link
- CRM integration (webhook to Airtable/HubSpot)

---

### 3.2 Booking System

#### 3.2.1 Session Types & Configuration
| Session Type | Default Duration | Typical Price Range | Photographers |
|--------------|------------------|---------------------|---------------|
| Wedding | 8-12 hours | $3,000 - $8,000 | Lead + Second |
| Portrait | 1-2 hours | $300 - $800 | Any |
| Commercial | 4-8 hours | $1,500 - $5,000 | Specialized |
| Event | Hourly | $250/hr | Any |
| Engagement | 1 hour | $400 - $600 | Any |

#### 3.2.2 Availability Engine
- Per-photographer recurring weekly schedule
- One-off availability overrides (specific dates)
- Blocked time (vacations, maintenance, personal)
- Buffer time between sessions (configurable: 30-120 min)
- Minimum/maximum booking notice (24h / 365 days)
- Timezone-aware (client sees local time, stored in UTC)

#### 3.2.3 Booking Flow
1. **Select Session Type** → View packages
2. **Choose Package** → See inclusions, add-ons
3. **Select Date/Time** → Real-time calendar (Cal.com embed or custom)
4. **Select Photographer** (optional) → View bio, portfolio
5. **Add-ons** → Second shooter, drone, album, prints, rush delivery
6. **Contact Info** → Name, email, phone, event details
7. **Questionnaire** → Dynamic based on session type
8. **Contract** → E-sign (DocuSign/HelloSign embed or native)
9. **Deposit Payment** → Stripe PaymentIntent, 25% default
10. **Confirmation** → Email + SMS, calendar invite, portal access

#### 3.2.4 Automated Communications
| Trigger | Template | Channel | Timing |
|---------|----------|---------|--------|
| Booking Created | Confirmation | Email + SMS | Immediate |
| Deposit Received | Receipt | Email | Immediate |
| 48h Before | Reminder | Email + SMS | -48h |
| 24h Before | Final Reminder | SMS | -24h |
| Day Of | Check-in | SMS | Morning |
| Session Complete | Thank You | Email | +2h |
| Gallery Ready | Delivery | Email | When published |
| 7 Days Before Expiry | Expiry Warning | Email | -7d |
| 1 Day Before Expiry | Final Warning | Email + SMS | -1d |
| Review Request | Review Link | Email | +14d post-delivery |

#### 3.2.5 Calendar Sync
- Two-way sync with Google Calendar, Outlook, Apple Calendar
- Via Cal.com or Nylas API
- Conflict detection across all calendars
- Photographer can manage in their preferred calendar

#### 3.2.6 Rescheduling & Cancellation
- Policy-based: Full refund >30 days, 50% 14-30 days, none <14 days
- Client self-service in portal (within policy window)
- Admin override with reason logging
- Automatic refund via Stripe
- Waitlist notification for freed slots

---

### 3.3 Client Portal

#### 3.3.1 Authentication
- Magic link (email) + password
- Social login: Google, Apple
- 2FA for admin/photographer roles
- Session persistence: 30 days "Remember me"
- Role-based redirects after login

#### 3.3.2 Dashboard Overview
- Upcoming sessions (countdown, details, actions)
- Active galleries (proofing status, expiry)
- Recent orders (status, tracking)
- Invoices (due, paid, overdue)
- Contracts (pending signature)
- Notifications bell

#### 3.3.3 Proofing Gallery
- Masonry grid, infinite scroll
- **Interactions:**
  - Heart ♡ = Favorite (toggle)
  - Star ★ = Rating (1-5, click to set)
  - Comment bubble = Threaded comments per image
  - Checkbox = Select for album/order (multi-select toolbar)
- **Toolbar:** Filter (All, Favorites, Rated 5★, Unrated), Sort (Custom, Date, Rating, Name)
- **Share:** Generate secure share link with custom permissions
- **Mobile:** Touch-optimized, swipe navigation, pull-to-refresh
- **Accessibility:** Keyboard nav, ARIA labels, screen reader announcements

#### 3.3.4 File Delivery
- Secure signed URLs (expiry: 7 days, configurable)
- Download options: Individual, ZIP (streamed), Original + Web sizes
- Watermarking: Optional, configurable opacity/position
- Delivery notifications with direct links
- Access logs (who downloaded what, when)

#### 3.3.5 Project Timeline
- Kanban-style or vertical timeline
- Stages: Booked → Contract Signed → Shoot Day → Editing → Review → Delivered → Archived
- Each stage: description, due date, responsible party, status
- Real-time updates via Server-Sent Events or polling
- Client can comment on timeline events

#### 3.3.6 Contracts & Invoices
- Embedded document viewer (PDF)
- E-signature: Draw, type, or upload
- Audit trail: viewed, signed, IP, timestamp
- Invoice: Stripe-hosted or PDF, pay now button
- Payment history with receipts

#### 3.3.7 Appointment Management
- View upcoming sessions
- Reschedule (shows photographer availability)
- Cancel (shows policy, confirms)
- Add-ons purchase
- Questionnaire completion

---

### 3.4 E-Commerce (Shop)

#### 3.4.1 Product Types

| Type | Examples | Delivery | Inventory |
|------|----------|----------|-----------|
| Digital Package | Session + 50 edited images | Instant gallery link | N/A |
| Physical Prints | 4x6, 8x10, 11x14, Canvas, Metal | Ship (Printful/Gelato or self) | Tracked |
| Albums | Wedding album, Parent album | Ship | Tracked |
| Presets/LUTs | Lightroom, Capture One, DaVinci | Instant download | N/A |
| Courses | "Mastering Wedding Photography" | Video modules (Mux) | N/A |
| Workshops | Live Zoom + recording | Calendar invite + recording | Seats tracked |
| Subscriptions | Monthly session retainer | Recurring access | N/A |
| Gift Cards | $100, $250, Custom | Email + PDF | Codes tracked |

#### 3.4.2 Shopping Cart
- Persistent (localStorage + server sync)
- Drawer/sidebar (not full page)
- Quantity, variant selection, remove
- Promo code input
- Estimated shipping/tax
- "Save for later" wishlist

#### 3.4.3 Checkout Flow
1. Cart review
2. Email (guest) or login
3. Shipping address (autocomplete via Google Places)
4. Shipping method (rates from carrier API or flat)
5. Payment: Stripe Elements (card, Apple Pay, Google Pay, Link)
6. Order confirmation → Email, SMS, portal order page

#### 3.4.4 Subscriptions (Stripe Billing)
- Plans: Monthly, Quarterly, Annual
- Features: X sessions/year, priority booking, discounts, gallery storage
- Customer portal: Pause, cancel, update payment, view history
- Proration on upgrade/downgrade
- Webhook handling for status changes

#### 3.4.5 Gift Cards
- Purchase: Custom amount or preset denominations
- Delivery: Email (immediate/scheduled), PDF for print
- Redemption: Code at checkout, applies to any product
- Balance tracking, partial redemption
- Expiry: Configurable (default 1 year), legal compliance

#### 3.4.6 Order Fulfillment
- Admin: Order dashboard, filter by status
- Print-on-demand: Auto-submit to Printful/Gelato via webhook
- Self-fulfilled: Packing slip, shipping label generation (Shippo/EasyPost)
- Tracking: Auto-email customer, update order status
- Returns/Refunds: RMA workflow, restock inventory

---

### 3.5 Admin Dashboard

#### 3.5.1 Navigation
- Sidebar: Overview, Bookings, Clients, Galleries, Orders, Products, Courses, Content, Settings
- Top bar: Search (Cmd+K), Notifications, User menu, Studio switcher (multi-tenant ready)
- Responsive: Collapsible sidebar, mobile drawer

#### 3.5.2 Booking Management
- Calendar view (month, week, day) with drag-drop
- List view with filters: Date range, Photographer, Status, Session type
- Bulk actions: Confirm, Cancel, Reschedule, Email, Export CSV
- Create manual booking (walk-ins, phone bookings)
- Override availability, block time

#### 3.5.3 Client CRM
- Client list: Search, filter (tags, LTV, last contact)
- Client profile: Timeline, bookings, orders, galleries, invoices, notes, tags
- Communication log: Emails, SMS, notes
- Export segment for marketing

#### 3.5.4 Gallery Management
- Create gallery from Lightroom/Folder upload (drag-drop, progress)
- Batch actions: Watermark, resize, rename, organize
- Settings per gallery: Expiry, password, permissions, watermark
- Client access logs
- Storage usage per photographer

#### 3.5.5 Order & Inventory Management
- Order pipeline: New → Processing → Shipped → Delivered
- Inventory alerts (low stock)
- Fulfillment queue with packing slips
- Returns dashboard

#### 3.5.6 Product & Course Management
- Product CRUD with variants, images, SEO
- Course builder: Modules → Lessons → Resources
- Video upload → Mux/Cloudflare Stream (auto-transcode)
- Certificate designer (template + variables)

#### 3.5.7 Content Management (TinaCMS)
- Visual editor for: Pages, Portfolio items, Blog posts, Team bios, Pricing
- Collections: Portfolio, Blog, Team, FAQ, Testimonials
- Fields: Text, Rich text, Image, Gallery, Reference, Boolean, Select
- Preview mode, version history (Git), publishing workflow

#### 3.5.8 Analytics & Reporting
- Revenue: Daily, weekly, monthly, YoY
- Booking conversion funnel
- Photographer utilization
- Popular packages, add-ons
- Gallery engagement (views, favorites, downloads)
- Client acquisition channels
- Export: CSV, PDF, scheduled email reports

#### 3.5.9 Settings
- Studio info, branding, contact
- Booking rules, policies, email templates
- Payment: Stripe keys, webhook endpoints
- Integrations: Cal.com, Printful, Mux, Social
- Team: Invite photographers, set permissions
- Feature flags

---

### 3.6 Photographer Dashboard (Subset of Admin)
- Personal calendar & bookings
- My galleries (create, manage)
- My clients (assigned only)
- Earnings & payouts (Stripe Connect)
- Profile & portfolio management
- Availability management

---

## 4. Non-Functional Requirements

### 4.1 Performance
| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTFB (Time to First Byte) | < 200ms |
| Lighthouse Performance Score | > 90 |
| Bundle Size (gzipped) | < 200KB initial JS |

**Strategies:**
- ISR for portfolio, blog, product pages (revalidate: 1 hour)
- Server Components by default, Client Components only when needed
- Next.js Image optimization (AVIF/WebP, responsive sizes)
- Font optimization: `next/font` with variable fonts, preload
- Code splitting: Dynamic imports for heavy components (calendar, charts)
- Edge middleware for auth, geo-redirects
- CDN caching for static assets (1 year, immutable)

### 4.2 Accessibility (WCAG 2.1 AA)
- Semantic HTML5, proper heading hierarchy
- Color contrast: 4.5:1 normal, 3:1 large text
- Focus visible: Custom focus rings, skip links
- Keyboard navigation: All interactive elements
- ARIA labels, roles, live regions for dynamic content
- Alt text for all images (required in CMS)
- Form labels, error messages, instructions
- Reduced motion preference respected
- Screen reader tested: NVDA, VoiceOver, JAWS

### 4.3 Security
- **Authentication:** NextAuth.js with secure cookies, CSRF protection, rate limiting
- **Authorization:** Role-based (RBAC) + resource-level (ownership checks)
- **Data:** HTTPS only, HSTS, CSP headers, input validation (Zod), SQL injection prevention (Prisma)
- **Payments:** Stripe handles PCI, no card data on our servers
- **Files:** Signed URLs, private buckets, virus scanning (UploadThing), type validation
- **Secrets:** Environment variables, Vercel encrypted env, rotation policy
- **Audit:** All admin actions logged, immutable audit trail
- **Dependencies:** `npm audit`, Dependabot, SBOM generation

### 4.4 SEO
- Dynamic metadata per route (generateMetadata)
- Structured data: LocalBusiness, Service, Product, Course, Article, FAQPage, Review
- Sitemap.xml (auto-generated, includes all public routes)
- Robots.txt (disallow admin, portal, api)
- Canonical URLs, hreflang for multi-language
- Open Graph / Twitter Cards on all shareable pages
- Image SEO: descriptive filenames, alt text, ImageObject schema
- Core Web Vitals monitoring (Vercel Analytics + GA4)

### 4.5 Reliability & Observability
- **Uptime:** 99.9% target (Vercel SLA)
- **Error Tracking:** Sentry (frontend + backend)
- **Logging:** Structured JSON logs (Pino), correlated with request IDs
- **Monitoring:** Vercel Analytics, custom health checks (`/api/health`)
- **Alerting:** PagerDuty/Opsgenie for critical errors, deployment failures
- **Backups:** Daily PostgreSQL backups (Point-in-time recovery), Git for content

### 4.6 Scalability
- Stateless Next.js (horizontal scaling on Vercel)
- Connection pooling: PgBouncer (Supabase/Neon) or Prisma Data Proxy
- Database read replicas for analytics queries
- Edge caching for public pages
- Queue for heavy tasks: Email, video processing, report generation (Inngest/Trigger.dev)

---

## 5. User Flows

### 5.1 New Client Booking Flow
```
Landing → Portfolio → Services → Select Package → Check Availability
  → Select Date/Time → Photographer (optional) → Add-ons
  → Contact Details → Questionnaire → Contract Review → E-Sign
  → Deposit Payment → Confirmation → Portal Access
```

### 5.2 Returning Client Portal Flow
```
Login (Magic Link) → Dashboard
  → Gallery: Proof → Favorite/Rate/Comment → Share → Select for Album
  → Download: Choose size → ZIP or Individual → Secure Links
  → Timeline: View Progress → Comment
  → Orders: View History → Track Shipment → Reorder
  → Book Again: Pre-filled preferences
```

### 5.3 Shop Purchase Flow
```
Browse Shop → Filter/Select Product → Product Detail
  → Select Variants → Add to Cart → Cart Drawer
  → Checkout → Shipping → Payment → Confirmation
  → Digital: Instant Access | Physical: Tracking Email
```

### 5.4 Photographer Workflow
```
Login → Dashboard → Today's Sessions
  → Shoot Day: Upload to Gallery (mobile) → Auto-optimize
  → Editing: Update Timeline → Notify Client
  → Gallery Ready: Publish → Client Notified
  → Proofing: Monitor Favorites → Final Selection
  → Delivery: Generate Download Links → Mark Delivered
```

### 5.5 Admin Management Flow
```
Login → Admin Dashboard
  → Bookings: Calendar View → Drag-Drop Reschedule → Bulk Actions
  → Clients: Search → Profile → Communication Log → Tag/Note
  → Galleries: Create → Batch Upload → Settings → Publish
  → Orders: Pipeline → Fulfill → Ship → Track
  → Content: TinaCMS → Edit Live → Preview → Publish
  → Settings: Configure → Test → Save
```

---

## 6. Integrations

### 6.1 Required Integrations

| Service | Purpose | Implementation |
|---------|---------|----------------|
| **Stripe** | Payments, subscriptions, Connect, invoices | Server Actions + Webhooks |
| **Cal.com / Nylas** | Calendar sync, availability | OAuth + Webhooks |
| **UploadThing / S3 / R2** | File uploads, signed URLs | React components + Server Actions |
| **Resend** | Transactional emails | React Email templates + API |
| **TinaCMS** | Visual content editing | Next.js plugin + GitHub/GitLab |
| **Mux / Cloudflare Stream** | Course video hosting | Direct upload + Webhooks |
| **Printful / Gelato** | Print fulfillment (optional) | Webhook auto-submit |
| **DocuSign / HelloSign** | Contract e-signature | Embedded signing + Webhooks |
| **Shippo / EasyPost** | Shipping labels, tracking | API + Webhooks |
| **Google Places** | Address autocomplete | Places Autocomplete API |

### 6.2 Webhook Endpoints

| Endpoint | Source | Events |
|----------|--------|--------|
| `/api/webhooks/stripe` | Stripe | `payment_intent.*`, `invoice.*`, `customer.subscription.*`, `checkout.session.completed` |
| `/api/webhooks/cal` | Cal.com | `booking.created`, `booking.rescheduled`, `booking.cancelled` |
| `/api/webhooks/uploadthing` | UploadThing | `upload.completed`, `upload.failed` |
| `/api/webhooks/mux` | Mux | `video.asset.ready`, `video.asset.errored` |
| `/api/webhooks/printful` | Printful | `order.created`, `order.shipped`, `order.delivered` |
| `/api/webhooks/tina` | TinaCMS | `content.updated`, `content.published` |

---

## 7. Testing Strategy

### 7.1 Unit Tests (Vitest)
- **Target:** 80% coverage for lib/, hooks/, validations/
- **Focus:** Business logic (pricing, availability, date utils, form validation)
- **Mocking:** Prisma client, Stripe, external APIs

### 7.2 Integration Tests (Vitest + Testcontainers)
- **Target:** API routes, Server Actions, database operations
- **Database:** Testcontainers PostgreSQL
- **Focus:** Booking creation, order processing, payment webhooks

### 7.3 E2E Tests (Playwright)
- **Critical Paths:**
  1. Complete booking flow (happy path + edge cases)
  2. Client portal proofing + download
  3. Shop checkout (guest + logged in)
  4. Admin gallery creation + publish
  5. Photographer dashboard workflow
- **Browsers:** Chromium, Firefox, WebKit
- **Mobile:** iPhone 14, Pixel 7 viewports
- **CI:** GitHub Actions + Playwright Cloud

### 7.4 Visual Regression (Chromatic)
- Storybook stories for all UI components
- Review on every PR
- Baseline on main branch

### 7.5 Accessibility Testing
- axe-core in CI (Playwright + axe)
- Manual testing with screen readers
- Lighthouse CI accessibility score > 95

---

## 8. Deployment & DevOps

### 8.1 Environments

| Environment | URL | Database | Purpose |
|-------------|-----|----------|---------|
| **Local** | localhost:3000 | Docker PostgreSQL | Development |
| **Preview** | `pr-<num>.vercel.app` | Neon branch | PR testing |
| **Staging** | `staging.studio.com` | Neon staging | QA, client review |
| **Production** | `studio.com` | Neon/PlanetScale prod | Live |

### 8.2 CI/CD Pipeline (GitHub Actions)

```yaml
# On PR
1. Install deps (pnpm)
2. Type check (tsc)
3. Lint (eslint)
4. Format check (prettier)
5. Unit tests (vitest)
6. Build (next build)
7. E2E tests (playwright) - on preview deploy
8. Visual regression (chromatic)

# On merge to main
1. All above +
2. Deploy to Staging
3. Smoke tests
4. Manual approval
5. Deploy to Production
```

### 8.3 Database Migrations
- `prisma migrate dev` locally
- `prisma migrate deploy` in CI (staging/prod)
- Backward-compatible: Add columns, never remove in same deploy
- Seed script for demo data

### 8.4 Rollback Strategy
- Vercel instant rollback (previous deployment)
- Database: Point-in-time recovery (PITR)
- Feature flags for risky features

---

## 9. Content Management (TinaCMS)

### 9.1 Collections

| Collection | Fields | Location |
|------------|--------|----------|
| **Pages** | title, slug, blocks (Hero, Gallery, Testimonials, CTA, FAQ), seo | `/content/pages/` |
| **Portfolio** | title, category, photographer, coverImage, galleryImages, description, date, featured, seo | `/content/portfolio/` |
| **Blog** | title, slug, excerpt, content (MDX), coverImage, author, tags, categories, publishedAt, seo | `/content/blog/` |
| **Team** | name, role, bio, shortBio, avatar, specialties, experienceYears, socialLinks, order | `/content/team/` |
| **Pricing** | sessionType, packages (name, price, duration, includes, excludes, featured), faqs | `/content/pricing/` |
| **FAQ** | question, answer, category, order | `/content/faq/` |
| **Testimonials** | clientName, role, content, rating, image, sessionType, photographer, featured | `/content/testimonials/` |

### 9.2 Block Types (for Pages)
- Hero (video/image, headline, subhead, CTA)
- Gallery (masonry, justified, carousel)
- Testimonials (carousel, grid, masonry)
- CTA (single, dual, form)
- FAQ (accordion, list)
- Team (grid, list)
- Pricing Table
- Rich Text (MDX)
- Image + Text (alternating)
- Stats Counter
- Logo Cloud

---

## 10. Email Templates (React Email)

### 10.1 Transactional Templates

| Template | Trigger | Variables |
|----------|---------|-----------|
| `booking-confirmation` | Booking created | clientName, bookingNumber, sessionType, date, time, location, photographer, package, depositAmount, portalLink |
| `deposit-received` | Payment succeeded | clientName, bookingNumber, amount, balanceDue, receiptLink |
| `booking-reminder-48h` | 48h before | clientName, bookingNumber, date, time, location, photographer, whatToBring, contactInfo |
| `booking-reminder-24h` | 24h before | clientName, bookingNumber, date, time, location, weather, finalChecklist |
| `gallery-ready` | Gallery published | clientName, galleryName, galleryLink, expiresAt, downloadInstructions |
| `gallery-expiring-7d` | 7 days before expiry | clientName, galleryName, galleryLink, daysRemaining |
| `gallery-expiring-1d` | 1 day before expiry | clientName, galleryName, galleryLink, urgent |
| `delivery-complete` | Files delivered | clientName, galleryName, downloadLinks, expiryDate |
| `contract-sent` | Contract created | clientName, contractTitle, contractLink, expiresAt |
| `contract-signed` | Contract signed | clientName, contractTitle, signedAt, nextSteps |
| `invoice-sent` | Invoice created | clientName, invoiceNumber, amount, dueDate, payLink |
| `invoice-overdue` | Past due date | clientName, invoiceNumber, amount, daysOverdue, payLink |
| `payment-failed` | Payment failed | clientName, bookingNumber, amount, retryLink, supportLink |
| `review-request` | 14 days post-delivery | clientName, galleryName, reviewLink, photographerName |
| `subscription-renewal` | Before renewal | clientName, planName, amount, date, manageLink |
| `subscription-cancelled` | Cancelled | clientName, planName, endDate, reactivateLink |
| `gift-card-purchased` | Gift card bought | purchaserName, recipientName, code, amount, message, pdfLink |
| `gift-card-received` | Gift card sent | recipientName, senderName, code, amount, message, redeemLink |
| `order-confirmation` | Order placed | clientName, orderNumber, items, total, shippingAddress, estimatedDelivery |
| `order-shipped` | Shipment created | clientName, orderNumber, trackingNumber, carrier, trackingLink, items |
| `course-enrollment` | Course purchased | clientName, courseTitle, courseLink, modules, certificateInfo |
| `welcome` | Account created | clientName, portalLink, photographerName, nextSteps |

### 10.2 Design System
- Consistent header: Logo, studio name
- Consistent footer: Contact, social, unsubscribe, privacy
- Responsive: 600px max width, mobile-first
- Dark mode support (media query)
- Accessible: Semantic HTML, alt text, contrast

---

## 11. Migration & Launch Plan

### 11.1 Phase 1: Foundation (Weeks 1-3)
- [ ] Next.js + TypeScript + Tailwind + shadcn/ui setup
- [ ] Prisma schema + PostgreSQL (local + Neon)
- [ ] NextAuth.js (credentials + Google + magic links)
- [ ] Role-based access control middleware
- [ ] TinaCMS setup + collections
- [ ] CI/CD pipeline + Vercel environments
- [ ] Basic layout: Header, Footer, Providers
- [ ] Design system: Colors, Typography, Spacing, Components

### 11.2 Phase 2: Public Website (Weeks 3-5)
- [ ] Home page with hero, featured work, testimonials
- [ ] Portfolio gallery (TinaCMS managed)
- [ ] Services & Pricing page
- [ ] About/Team page
- [ ] Blog with MDX + TinaCMS
- [ ] Contact/Quote form + email
- [ ] SEO setup (sitemap, robots, structured data)
- [ ] Performance optimization (ISR, images, fonts)

### 11.3 Phase 3: Booking System (Weeks 5-9)
- [ ] Package & Add-on management (Admin)
- [ ] Availability engine (recurring + overrides)
- [ ] Booking flow (multi-step form)
- [ ] Calendar integration (Cal.com embed or custom)
- [ ] Contract generation + e-sign (DocuSign/HelloSign)
- [ ] Stripe deposit payment + webhooks
- [ ] Automated email/SMS sequences
- [ ] Rescheduling/cancellation logic
- [ ] Photographer calendar sync

### 11.4 Phase 4: Client Portal (Weeks 9-13)
- [ ] Authentication + dashboard layout
- [ ] Proofing gallery (favorites, ratings, comments, share)
- [ ] File delivery (signed URLs, ZIP streaming, watermarks)
- [ ] Project timeline (Kanban + notifications)
- [ ] Contracts & Invoices viewer
- [ ] Appointment management
- [ ] Notifications center
- [ ] Mobile optimization + PWA

### 11.5 Phase 5: E-Commerce (Weeks 13-17)
- [ ] Product CRUD (Admin) + variants
- [ ] Shop frontend (grid, filters, product detail)
- [ ] Cart + Checkout (Stripe Elements)
- [ ] Digital delivery (instant, license keys)
- [ ] Physical fulfillment (Printful/Gelato or self)
- [ ] Subscriptions (Stripe Billing + customer portal)
- [ ] Gift cards (purchase, email, PDF, redeem)
- [ ] Courses (Mux video, progress, certificates)
- [ ] Order management (Admin)

### 11.6 Phase 6: Admin Dashboard (Weeks 17-20)
- [ ] Booking calendar + management
- [ ] Client CRM
- [ ] Gallery management (bulk upload, settings)
- [ ] Order fulfillment pipeline
- [ ] Product/Course management
- [ ] Content management (TinaCMS visual editor)
- [ ] Analytics dashboard (Recharts)
- [ ] Settings (studio, booking, email, integrations)
- [ ] Team management (photographers, roles)

### 11.7 Phase 7: Polish & Launch (Weeks 20-22)
- [ ] Accessibility audit + fixes
- [ ] Performance audit + optimization
- [ ] Cross-browser testing
- [ ] Load testing (k6)
- [ ] Security audit (headers, CSP, dependencies)
- [ ] Content migration (existing portfolio, blog)
- [ ] Client training + documentation
- [ ] Soft launch (beta clients)
- [ ] Production launch
- [ ] Post-launch monitoring (2 weeks)

---

## 12. Risks & Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Stripe webhook failures | Medium | High | Idempotency keys, retry logic, dead letter queue, alerting |
| Calendar sync conflicts | Medium | Medium | Conflict detection UI, manual override, last-write-wins with audit |
| Large file uploads (RAW/video) | High | Medium | Chunked uploads (UploadThing), progress UI, background processing |
| Gallery performance (1000+ images) | Medium | High | Virtualization, progressive loading, CDN, pagination |
| TinaCMS Git conflicts | Low | Medium | Branch strategy, preview deployments, conflict resolution UI |
| Photographer no-shows | Low | High | Automated reminders, backup photographer list, contract clauses |
| Data migration from legacy | Medium | High | Automated scripts, validation reports, parallel run period |
| SEO regression on redesign | Medium | High | Pre-launch crawl comparison, 301 redirects, monitoring |
| Stripe Connect onboarding friction | Medium | Medium | Embedded onboarding, status tracking, support docs |

---

## 13. Success Metrics (KPIs)

| Metric | Baseline | Target (6 months) | Target (12 months) |
|--------|----------|-------------------|---------------------|
| Monthly Bookings | - | 50 | 100 |
| Booking Conversion Rate | - | 15% | 20% |
| Average Order Value | - | $800 | $1,200 |
| Client Portal Adoption | - | 80% | 95% |
| Gallery Proofing Completion | - | 70% | 90% |
| Repeat Client Rate | - | 25% | 40% |
| Revenue from Shop | - | 20% | 35% |
| Course Enrollment | - | 10/mo | 50/mo |
| Subscription MRR | - | $2,000 | $10,000 |
| NPS Score | - | 50 | 70 |
| Page Load Time (LCP) | - | <2.5s | <1.8s |
| Admin Time Saved/Booking | - | 30 min | 45 min |

---

## 14. Appendix

### 14.1 Glossary
- **ISR:** Incremental Static Regeneration
- **RBAC:** Role-Based Access Control
- **PITR:** Point-In-Time Recovery
- **MRR:** Monthly Recurring Revenue
- **NPS:** Net Promoter Score
- **LCP/FID/CLS:** Core Web Vitals

### 14.2 References
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [NextAuth.js v5 Guide](https://authjs.dev/getting-started)
- [Stripe Docs](https://stripe.com/docs)
- [TinaCMS Docs](https://tina.io/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Email](https://react.email/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Document Control**
- Author: [Your Name]
- Reviewers: [Stakeholders]
- Approval: [Date]
- Next Review: [Date + 3 months]