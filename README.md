# Studio Web App

A comprehensive web application for photography/videography studios featuring portfolio showcase, client booking, e-commerce, client portal, and admin management.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (Auth.js) v5
- **Payments**: Stripe (Subscriptions, Connect, Webhooks)
- **CMS**: TinaCMS (Git-based visual editing)
- **File Storage**: UploadThing / S3 / Cloudflare R2
- **Email**: Resend + React Email
- **Calendar**: Cal.com / Nylas
- **Video**: Mux / Cloudflare Stream
- **Hosting**: Vercel
- **Testing**: Vitest + Playwright

## 📋 Features

### Public Website
- Portfolio gallery with filtering & lightbox
- Services & pricing with package comparison
- Blog with MDX support
- Shop with digital/physical products
- Contact & quote forms

### Booking System
- Multi-step booking flow
- Real-time availability calendar
- Package & add-on selection
- Contract e-signature
- Deposit payments (Stripe)
- Automated email/SMS reminders
- Calendar sync (Google, Outlook, Apple)

### Client Portal
- Proofing galleries (favorites, ratings, comments)
- Secure file delivery (signed URLs, ZIP downloads)
- Project timeline tracking
- Contracts & invoices management
- Appointment management

### E-Commerce
- Digital packages & instant delivery
- Physical prints & albums (Printful/Gelato integration)
- Presets/LUTs & digital downloads
- Courses & workshops (video hosting)
- Subscriptions & memberships
- Gift cards

### Admin Dashboard
- Booking calendar & management
- Client CRM
- Gallery management (bulk upload, settings)
- Order fulfillment pipeline
- Product & course management
- Content management (TinaCMS visual editor)
- Analytics & reporting
- Team management

## 🛠️ Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 16+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd studio-web-app

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Set up database
pnpm db:generate
pnpm db:push
pnpm db:seed

# Start development server
pnpm dev
```

### Environment Variables

See `.env.example` for all required variables. Key variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/studio"

# Auth
AUTH_SECRET="your-32-char-secret"
AUTH_URL="http://localhost:3000"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email (Resend)
RESEND_API_KEY="re_..."

# File Storage (UploadThing)
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="..."

# Calendar (Cal.com)
CAL_COM_API_KEY="cal_..."

# TinaCMS
TINA_CLIENT_ID="..."
TINA_TOKEN="..."
```

## 📁 Project Structure

```
studio-web-app/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Auth routes
│   │   ├── (public)/        # Public marketing pages
│   │   ├── (dashboard)/     # Protected dashboard routes
│   │   │   ├── client/      # Client portal
│   │   │   ├── photographer/# Photographer dashboard
│   │   │   └── admin/       # Admin panel
│   │   └── api/             # API routes & Server Actions
│   ├── components/
│   │   ├── ui/              # Base UI components (shadcn/ui)
│   │   ├── forms/           # Form components
│   │   ├── booking/         # Booking-specific components
│   │   ├── shop/            # Shop/product components
│   │   ├── portal/          # Client portal components
│   │   └── admin/           # Admin dashboard components
│   ├── lib/                 # Utilities & configurations
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript types
│   └── styles/              # Global styles
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seeding
├── docs/                    # Documentation
├── wireframes/              # Wireframe documentation
└── tests/                   # Test files
```

## 🗄️ Database Schema

The Prisma schema includes models for:
- Users, Photographers, Clients
- Packages, Add-ons, Availability
- Bookings, Payments, Contracts
- Galleries, Images, Favorites, Ratings
- Products, Variants, Orders, Shipments
- Courses, Modules, Lessons, Enrollments
- Subscriptions, Gift Cards
- Blog Posts, Portfolio Items, Team Members
- Settings, Email Templates, Audit Logs

## 🔐 Authentication & Authorization

Roles: `ADMIN`, `PHOTOGRAPHER`, `CLIENT`

- Role-based access control (RBAC)
- Resource-level permissions (ownership checks)
- Magic links + password + OAuth (Google, GitHub)
- 2FA for admin/photographer roles

## 💳 Payments

- Stripe PaymentIntents for deposits & orders
- Stripe Subscriptions for recurring plans
- Stripe Connect for photographer payouts
- Webhook handling for all events
- Automatic invoice generation

## 📧 Email System

- React Email templates
- Resend for delivery
- 20+ transactional templates
- Automatic sequences (reminders, follow-ups)

## 🖼️ Image Pipeline

- UploadThing for direct uploads
- Next.js Image optimization (AVIF/WebP)
- Responsive sizes & lazy loading
- Watermarking for proofing galleries
- CDN delivery

## 📅 Calendar Integration

- Cal.com for booking embed & availability
- Nylas for multi-calendar sync
- Two-way sync with Google/Outlook/Apple
- Conflict detection

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Visual regression
pnpm test:ui
```

## 📦 Deployment

### Vercel (Recommended)

1. Connect repository to Vercel
2. Add environment variables
3. Deploy

### Docker

```bash
docker build -t studio-web-app .
docker run -p 3000:3000 --env-file .env.local studio-web-app
```

## 📚 Documentation

- [Project Specification](docs/PROJECT_SPEC.md)
- [Wireframes](docs/WIREFRAMES.md)
- [API Documentation](docs/API.md) (to be created)
- [Database Schema](prisma/schema.prisma)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

- Documentation: [docs/](docs/)
- Issues: GitHub Issues
- Email: support@studio.com

---

Built with ❤️ for photography studios worldwide.