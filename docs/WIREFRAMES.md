# Wireframes & User Flow Documentation

**Version:** 1.0  
**Status:** Draft  

---

## 1. Wireframe Conventions

### 1.1 Notation
- `[Component]` = Reusable component
- `{Dynamic Content}` = Data-driven content
- `(State)` = Interactive state (hover, active, loading, error)
- `→` = Navigation flow
- `↳` = Nested/child element

### 1.2 Breakpoints
| Breakpoint | Width | Device |
|------------|-------|--------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Ultra-wide |

### 1.3 Color Coding (for annotated wireframes)
- 🔵 **Blue** = Primary actions (CTAs, links)
- 🟢 **Green** = Success states, confirmed items
- 🟡 **Yellow** = Warnings, pending states
- 🔴 **Red** = Errors, destructive actions
- ⚪ **Gray** = Disabled, placeholder, secondary info

---

## 2. Public Website Wireframes

### 2.1 Home Page (`/`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Logo | Navigation: Portfolio Services Shop Blog Contact│
│         [CTA: Book Session] [Login] [Cart: 0]                   │
├─────────────────────────────────────────────────────────────────┤
│ [Hero]                                                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  {Video Background / Image Carousel}                       │  │
│  │  ┌──────────────────────────────────────────────────────┐  │  │
│  │  │  {Studio Tagline}                                    │  │  │
│  │  │  {Main Headline: "Capturing Moments, Creating Memories"}│  │
│  │  │  [Primary CTA: Book a Session] [Secondary: View Work] │  │  │
│  │  └──────────────────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Trust Bar] 10+ Years • 500+ Weddings • 50+ Awards • 4.9★      │
├─────────────────────────────────────────────────────────────────┤
│ [Featured Work]                                                   │
│  {Section Title: "Recent Work"} [View All →]                     │
│  ┌─────────┬─────────┬─────────┬─────────┐                       │
│  │ [PortfolioCard] │ [PortfolioCard] │ [PortfolioCard] │       │
│  │ {Category Badge}│ {Category Badge}│ {Category Badge}│       │
│  │ {Image}         │ {Image}         │ {Image}         │       │
│  │ {Title}         │ {Title}         │ {Title}         │       │
│  │ {Photographer}  │ {Photographer}  │ {Photographer}  │       │
│  └─────────┴─────────┴─────────┴─────────┘                       │
├─────────────────────────────────────────────────────────────────┤
│ [Services Preview]                                                │
│  {Title: "Our Services"}                                         │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│  │ [ServiceCard]│ [ServiceCard]│ [ServiceCard]│ [ServiceCard]│  │
│  │ {Icon}       │ {Icon}       │ {Icon}       │ {Icon}       │  │
│  │ Weddings     │ Portraits    │ Commercial   │ Events       │  │
│  │ From $3,000  │ From $300    │ From $1,500  │ From $250/hr │  │
│  │ [View]       │ [View]       │ [View]       │ [View]       │  │
│  └──────────────┴──────────────┴──────────────┴──────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Testimonials Carousel]                                           │
│  {Title: "What Clients Say"}                                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ ◀  [TestimonialCard] {Quote} {Author} {Session Type} ★★★★★  ▶│
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Newsletter Signup]                                               │
│  {Title: "Get Photography Tips & Offers"}                        │
│  [Email Input] [Subscribe Button] {Privacy Note}                 │
├─────────────────────────────────────────────────────────────────┤
│ [Footer]                                                          │
│  Logo | Links: Portfolio, Services, Shop, Blog, Contact          │
│  Social Icons | Legal: Privacy, Terms | Copyright                │
└─────────────────────────────────────────────────────────────────┘
```

**Mobile (`sm`):**
- Hero: Stacked, video poster image
- Featured Work: Single column, horizontal scroll
- Services: 2-column grid
- Testimonials: Single card, swipe

---

### 2.2 Portfolio Gallery (`/portfolio`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                         │
├─────────────────────────────────────────────────────────────────┤
│ [Page Header]                                                    │
│  {Title: "Portfolio"} {Subtitle: "Explore our latest work"}     │
├─────────────────────────────────────────────────────────────────┤
│ [Filter Bar] (Sticky on scroll)                                  │
│  [Search Input]                                                  │
│  [Category Tabs: All | Weddings | Portraits | Commercial | ...] │
│  [Photographer Select] [Year Select] [Sort: Newest/Oldest/Pop]  │
│  [View Toggle: Grid / Masonry / List]                           │
├─────────────────────────────────────────────────────────────────┤
│ [Gallery Grid - Masonry]                                         │
│  ┌──────────────┬──────────────┬──────────────┐                 │
│  │ [PortfolioItem]              │ [PortfolioItem]              │
│  │ {Aspect Ratio: 3:4}          │ {Aspect Ratio: 4:3}          │
│  │ {Category Badge}             │ {Category Badge}             │
│  │ {Image (lazy loaded)}        │ {Image (lazy loaded)}        │
│  │ {Hover Overlay: View Details}│ {Hover Overlay: View Details}│
│  └──────────────┴──────────────┴──────────────┘                 │
│  {Infinite Scroll / Load More Button}                            │
├─────────────────────────────────────────────────────────────────┤
│ [Footer]                                                         │
└─────────────────────────────────────────────────────────────────┘
```

**Portfolio Item Modal (Lightbox):**
```
┌─────────────────────────────────────────────────────────────────┐
│ [Lightbox Overlay]                                               │
│  ◀ {Prev}  {Image/Video Fullscreen}  {Next} ▶                   │
│  {Counter: 3/12}                    [Close ✕]                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ {Title} | {Category} | {Photographer}                      │  │
│  │ {Description}                                               │  │
│  │ [Share] [Download*] [Fullscreen] [Info]                    │  │
│  └────────────────────────────────────────────────────────────┘  │
│  [Thumbnail Strip - Horizontal Scroll]                           │
└─────────────────────────────────────────────────────────────────┘
* Download only if permitted
```

---

### 2.3 Services & Pricing (`/services`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                         │
├─────────────────────────────────────────────────────────────────┤
│ [Page Header] {Title} {Subtitle}                                 │
├─────────────────────────────────────────────────────────────────┤
│ [Session Type Tabs] (Sticky)                                     │
│  [Weddings] [Portraits] [Commercial] [Events] [Engagement]      │
├─────────────────────────────────────────────────────────────────┤
│ [Package Comparison Table] (Desktop)                             │
│  ┌──────────────────┬──────────────┬──────────────┬────────────┐ │
│  │ Feature          │ Essential    │ Premium      │ Luxury     │ │
│  ├──────────────────┼──────────────┼──────────────┼────────────┤ │
│  │ Duration         │ 4 hours      │ 8 hours      │ 12 hours   │ │
│  │ Photographers    │ 1            │ 1 + 2nd      │ 2 + Asst   │ │
│  │ Edited Images    │ 200          │ 500          │ 800+       │ │
│  │ Online Gallery   │ 30 days      │ 1 year       │ Lifetime   │ │
│  │ USB Drive        │ -            │ ✓            │ ✓ (Custom) │ │
│  │ Album            │ -            │ -            │ ✓ Premium  │ │
│  │ Engagement Session│ -           │ ✓            │ ✓          │ │
│  │ Price            │ $3,000       │ $5,500       │ $8,500     │ │
│  │                  │ [Select]     │ [Select] ⭐  │ [Select]   │ │
│  └──────────────────┴──────────────┴──────────────┴────────────┘ │
│                                                                   │
│ [Package Cards] (Mobile)                                          │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [PackageCard] Premium ⭐                                    │  │
│  │ 8 Hours • 2 Photographers • 500 Images • 1 Year Gallery   │  │
│  │ $5,500 [Select]                                             │  │
│  │ [Toggle: What's Included ▼]                                │  │
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Add-ons Section]                                                │
│  {Title: "Popular Add-ons"}                                      │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│  │ [AddonCard]  │ [AddonCard]  │ [AddonCard]  │ [AddonCard]  │  │
│  │ 2nd Shooter  │ Drone        │ Rush Edit    │ Album Design │  │
│  │ $500         │ $300         │ $400         │ $800         │  │
│  └──────────────┴──────────────┴──────────────┴──────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [FAQ Accordion] (Schema.org FAQPage)                            │
│  [Question 1 ▼] [Question 2 ▼] [Question 3 ▼] ...              │
├─────────────────────────────────────────────────────────────────┤
│ [CTA Banner] {Custom Quote Request} [Get Custom Quote]          │
└─────────────────────────────────────────────────────────────────┘
```

---

### 2.4 Shop - Product Listing (`/shop`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] [Cart Drawer Trigger: 🛒 3 items - $450]               │
├─────────────────────────────────────────────────────────────────┤
│ [Sidebar - Filters] (Collapsible on Mobile)                     │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Category] ☐ Digital Packages  ☐ Prints  ☐ Albums         │  │
│  │            ☐ Presets/LUTs     ☐ Courses  ☐ Gift Cards     │  │
│  │ [Price Range] [$0 ────────────────●──── $2000]            │  │
│  │ [Collections] ☐ Wedding      ☐ Newborn   ☐ Best Sellers   │  │
│  │ [Tags]        ☐ Sale         ☐ New       ☐ Featured       │  │
│  │ [Format]      ☐ Digital      ☐ Physical                   │  │
│  │ [Clear All Filters]                                        │  │
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Main - Product Grid]                                            │
│  [Sort: Featured | Price Low-High | Price High-Low | Newest]    │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│  │ [ProductCard]│ [ProductCard]│ [ProductCard]│ [ProductCard]│  │
│  │ {Badge: Sale}│ {Badge: New} │              │              │  │
│  │ {Image}      │ {Image}      │ {Image}      │ {Image}      │  │
│  │ {Title}      │ {Title}      │ {Title}      │ {Title}      │  │
│  │ {Short Desc} │ {Short Desc} │ {Short Desc} │ {Short Desc} │  │
│  │ $XX.XX       │ $XX.XX       │ $XX.XX       │ $XX.XX       │  │
│  │ [Quick Add]  │ [Quick Add]  │ [Quick Add]  │ [Quick Add]  │  │
│  └──────────────┴──────────────┴──────────────┴──────────────┘  │
│  {Pagination / Infinite Scroll}                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Cart Drawer (Slide-in from right):**
```
┌─────────────────────────────────────┐
│ [Cart Header] Your Cart [✕ Close]   │
├─────────────────────────────────────┤
│ ┌─────────────────────────────────┐ │
│ │ [CartItem]                      │ │
│ │ {Thumb} {Title} {Variant}       │ │
│ │ Qty: [-] 2 [+]  $XX.XX          │ │
│ │ [Remove] [Save for Later]       │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ [Promo Code Input] [Apply]      │ │
│ └─────────────────────────────────┘ │
│ ┌─────────────────────────────────┐ │
│ │ Subtotal:        $XXX.XX        │ │
│ │ Estimated Tax:   $XX.XX         │ │
│ │ Shipping:        $XX.XX         │ │
│ │ ─────────────────────────       │ │
│ │ Total:           $XXX.XX        │ │
│ └─────────────────────────────────┘ │
│ [Checkout Button - Primary]         │
│ [Continue Shopping - Secondary]     │
└─────────────────────────────────────┘
```

---

### 2.5 Product Detail (`/shop/[slug]`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                         │
├─────────────────────────────────────────────────────────────────┤
│ [Breadcrumb] Home / Shop / Category / Product Name              │
├─────────────────────────────────────────────────────────────────┤
│ [Product Gallery]                    [Product Info - Sticky]    │
│  ┌────────────────────────────┐     ┌────────────────────────┐  │
│  │ {Main Image/Video}         │     │ {Category Badge}       │  │
│  │ [Zoom on Hover]            │     │ {Title}                │  │
│  │ [Fullscreen Button]        │     │ {Rating} ★★★★★ (XX)    │  │
│  └────────────────────────────┘     │ {Price} $XXX.XX        │  │
│  [Thumbnail Strip]                 │ {Short Description}    │  │
│  ┌──┬──┬──┬──┬──┐                  │                        │  │
│  │  │  │  │  │  │                  │ [Variant Selectors]    │  │
│  └──┴──┴──┴──┴──┘                  │ ┌────────────────────┐ │  │
│                                    │ │ Size: [8x10 ▼]     │ │  │
│                                    │ │ Finish: [Matte ▼]  │ │  │
│                                    │ │ Paper: [Lustre ▼]  │ │  │
│                                    │ └────────────────────┘ │  │
│                                    │                        │  │
│                                    │ [Quantity: [-] 1 [+]]  │  │
│                                    │                        │  │
│                                    │ [Add to Cart - Primary]│  │
│                                    │ [Buy Now - Secondary]  │  │
│                                    │                        │  │
│                                    │ {Delivery Info}        │  │
│                                    │ 📦 Ships in 2-3 days   │  │
│                                    │ 📧 Digital: Instant    │  │
│                                    │                        │  │
│                                    │ [Share] [Wishlist]     │  │
│                                    └────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Tabs: Description | Details | Reviews | Shipping]              │
│  [Description Tab - MDX Content]                                │
│  [Details Tab - Specs Table]                                    │
│  [Reviews Tab - List + Write Review Form]                       │
│  [Shipping Tab - Rates, Returns, FAQ]                           │
├─────────────────────────────────────────────────────────────────┤
│ [Related Products Carousel]                                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Booking Flow Wireframes

### 3.1 Step 1: Session Type Selection (`/book`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Progress: Step 1 of 6 - Session Type                  │
├─────────────────────────────────────────────────────────────────┤
│ [Step Indicator]                                                 │
│  ① Session Type → ② Package → ③ Date/Time → ④ Details          │
│  → ⑤ Contract → ⑥ Payment → ✓ Confirmed                         │
├─────────────────────────────────────────────────────────────────┤
│ [Session Type Cards]                                             │
│  ┌────────────────┬────────────────┬────────────────┐          │
│  │ [SessionCard]  │ [SessionCard]  │ [SessionCard]  │          │
│  │ {Icon: 💍}     │ {Icon: 👤}     │ {Icon: 🏢}     │          │
│  │ Weddings       │ Portraits      │ Commercial     │          │
│  │ 8-12 hours     │ 1-2 hours      │ 4-8 hours      │          │
│  │ From $3,000    │ From $300      │ From $1,500    │          │
│  │ [Select]       │ [Select]       │ [Select]       │          │
│  └────────────────┴────────────────┴────────────────┘          │
│  ┌────────────────┬────────────────┬────────────────┐          │
│  │ [SessionCard]  │ [SessionCard]  │ [SessionCard]  │          │
│  │ {Icon: 🎉}     │ {Icon: 💑}     │ {Icon: 📷}     │          │
│  │ Events         │ Engagement     │ Custom         │          │
│  │ Hourly         │ 1 hour         │ Tell us more   │          │
│  │ From $250/hr   │ From $400      │ [Request Quote]│          │
│  │ [Select]       │ [Select]       │                │          │
│  └────────────────┴────────────────┴────────────────┘          │
├─────────────────────────────────────────────────────────────────┤
│ [Footer] Back | Next: Select Package →                           │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 Step 2: Package Selection (`/book?session=wedding`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Progress: Step 2 of 6 - Choose Package                │
├─────────────────────────────────────────────────────────────────┤
│ [Package Comparison - Same as Services page but interactive]    │
│  ┌──────────────────┬──────────────┬──────────────┬────────────┐ │
│  │ Feature          │ Essential    │ Premium ⭐   │ Luxury     │ │
│  ├──────────────────┼──────────────┼──────────────┼────────────┤ │
│  │ Duration         │ 4 hours      │ 8 hours      │ 12 hours   │ │
│  │ Photographers    │ 1            │ 1 + 2nd      │ 2 + Asst   │ │
│  │ ...              │ ...          │ ...          │ ...        │ │
│  │ Price            │ $3,000       │ $5,500       │ $8,500     │ │
│  │ Deposit (25%)    │ $750         │ $1,375       │ $2,125     │ │
│  │                  │ [Select]     │ [Selected ✓] │ [Select]   │ │
│  └──────────────────┴──────────────┴──────────────┴────────────┘ │
│                                                                   │
│ [Package Details Accordion - Expands on Select]                  │
│  ▼ What's Included: 200 edited images, Online gallery (1yr)...  │
│  ▲ What's Not Included: Album, USB, Engagement session...        │
│                                                                   │
│ [Add-ons Preview]                                                 │
│  {Title: "Enhance Your Package"}                                 │
│  ☐ Second Shooter (+$500)  ☐ Drone Coverage (+$300)             │
│  ☐ Rush Delivery (+$400)   ☐ Premium Album (+$800)              │
│  ☐ Parent Albums (+$400)   ☐ Extra Hours (+$300/hr)             │
├─────────────────────────────────────────────────────────────────┤
│ [Footer] ← Back | Next: Select Date & Time →                     │
└─────────────────────────────────────────────────────────────────┘
```

### 3.3 Step 3: Date & Time Selection (`/book?session=wedding&package=premium`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Progress: Step 3 of 6 - Date & Time                   │
├─────────────────────────────────────────────────────────────────┤
│ [Photographer Selection] (Optional)                             │
│  {Title: "Choose Your Photographer"}                            │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [PhotographerCard] {Avatar} {Name} {Specialties} [Select]  │  │
│  │ [PhotographerCard] {Avatar} {Name} {Specialties} [Select]  │  │
│  │ [Any Available - I'm Flexible]                             │  │
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Calendar - Cal.com Embed or Custom]                            │
│  {Month Year}  ◀  ▶                                             │
│  ┌──┬──┬──┬──┬──┬──┬──┐                                        │
│  │Su│Mo│Tu│We│Th│Fr│Sa│                                        │
│  ├──┼──┼──┼──┼──┼──┼──┤                                        │
│  │  │  │ 1│ 2│ 3│ 4│ 5│  {Available: Green dot}               │
│  │ 6│ 7│ 8│ 9│10│11│12│  {Booked: Red dot}                    │
│  │13│14│15│16│17│18│19│  {Selected: Blue ring}                │
│  │20│21│22│23│24│25│26│  {Unavailable: Gray}                  │
│  │27│28│29│30│  │  │  │                                        │
│  └──┴──┴──┴──┴──┴──┴──┘                                        │
│                                                                   │
│ [Selected Date: Saturday, June 15, 2026]                        │
│                                                                   │
│ [Time Slots]                                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [TimeSlot] 9:00 AM - 5:00 PM (8 hrs)  [Select]            │  │
│  │ [TimeSlot] 10:00 AM - 6:00 PM (8 hrs) [Select]            │  │
│  │ [TimeSlot] 11:00 AM - 7:00 PM (8 hrs) [Select]            │  │
│  │ [TimeSlot] 12:00 PM - 8:00 PM (8 hrs) [Unavailable]       │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Timezone Notice] "Times shown in your timezone (EST)"          │
├─────────────────────────────────────────────────────────────────┤
│ [Footer] ← Back | Next: Event Details →                          │
└─────────────────────────────────────────────────────────────────┘
```

### 3.4 Step 4: Event Details & Questionnaire (`/book/...`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Progress: Step 4 of 6 - Event Details                 │
├─────────────────────────────────────────────────────────────────┤
│ [Contact Information]                                           │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Input] Full Name *                                        │  │
│  │ [Input] Email *                                            │  │
│  │ [Input] Phone *                                            │  │
│  │ [Checkbox] Receive SMS updates                             │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Event Details]                                                  │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Input] Event/Venue Name                                   │  │
│  │ [Textarea] Venue Address *                                 │  │
│  │ [Input] Guest Count                                        │  │
│  │ [Select] How did you hear about us?                        │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Dynamic Questionnaire - Based on Session Type]                 │
│  {Wedding Example:}                                             │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Input] Ceremony Start Time                                │  │
│  │ [Input] Reception End Time                                 │  │
│  │ [Checkbox] Getting Ready Coverage?                         │  │
│  │ [Checkbox] First Look?                                     │  │
│  │ [Textarea] Special Requests / Must-Have Shots              │  │
│  │ [Textarea] Vendor List (Planner, Florist, etc.)            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Add-ons Selection]                                              │
│  ☐ Second Shooter (+$500)  ☐ Drone Coverage (+$300)             │
│  ☐ Rush Delivery (+$400)   ☐ Premium Album (+$800)              │
│  ☐ Parent Albums (+$400)   ☐ Extra Hours (+$300/hr)             │
├─────────────────────────────────────────────────────────────────┤
│ [Footer] ← Back | Next: Review & Contract →                      │
└─────────────────────────────────────────────────────────────────┘
```

### 3.5 Step 5: Contract Review & E-Sign (`/book/...`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Progress: Step 5 of 6 - Contract & Deposit            │
├─────────────────────────────────────────────────────────────────┤
│ [Booking Summary Sidebar] (Sticky)                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Premium Wedding Package          $5,500                    │  │
│  │ Second Shooter                       $500                  │  │
│  │ Drone Coverage                       $300                  │  │
│  │ ─────────────────────────────────────────────              │  │
│  │ Subtotal                          $6,300                  │  │
│  │ Deposit (25%)                     $1,575  ← Due Now       │  │
│  │ Balance Due                       $4,725  ← Due 30 days   │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Contract Viewer]                                                │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ {Contract Title}                                           │  │
│  │ {Contract HTML Content - Scrollable}                       │  │
│  │                                                            │  │
│  │ [Signature Field]                                          │  │
│  │ ┌────────────────────────────────────────────────────────┐ │  │
│  │ │ [Draw Signature] [Type Name] [Upload Image]            │ │  │
│  │ │ {Name Input} {Date Auto-filled}                        │ │  │
│  │ └────────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  │ [I Agree Checkbox *]                                       │  │
│  │ [Sign Contract Button - Primary]                           │  │
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Footer] ← Back | Next: Payment → (Enabled after sign)          │
└─────────────────────────────────────────────────────────────────┘
```

### 3.6 Step 6: Deposit Payment (`/book/...`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Progress: Step 6 of 6 - Secure Payment                │
├─────────────────────────────────────────────────────────────────┤
│ [Payment Summary]                                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Deposit Due: $1,575.00                                     │  │
│  │ Balance Remaining: $4,725.00 (Due: May 15, 2026)          │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Stripe Payment Element]                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Card Number] [Expiry] [CVC] [Postal Code]                │  │
│  │ [Apple Pay] [Google Pay] [Link]                           │  │
│  │                                                            │  │
│  │ [Pay $1,575.00 Button - Primary, Loading State]          │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Security Badges] 🔒 SSL Secured • Stripe • PCI Compliant       │
│                                                                   │
│ [Terms] By paying, you agree to our Cancellation Policy         │
├─────────────────────────────────────────────────────────────────┤
│ [Footer] ← Back                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 3.7 Booking Confirmation (`/book/confirmed/[bookingId]`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                         │
├─────────────────────────────────────────────────────────────────┤
│ [Success State]                                                 │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ ✓                                                            │  │
│  │ Your Session is Booked!                                     │  │
│  │ Booking #BK-7X9K2M                                          │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Booking Details Card]                                          │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ 📅 Saturday, June 15, 2026  •  10:00 AM - 6:00 PM         │  │
│  │ 📍 The Grand Ballroom, 123 Main St, City                 │  │
│  │ 👤 Sarah Johnson (Lead Photographer)                      │  │
│  │ 📦 Premium Wedding + 2nd Shooter + Drone                  │  │
│  │ 💰 Deposit Paid: $1,575  •  Balance: $4,725 (Due May 15)  │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Next Steps]                                                     │
│  1. Check email for confirmation & contract copy                │
│  2. Add to calendar [Google] [Outlook] [Apple] [ICS Download]  │
│  3. Complete wedding questionnaire (link)                       │
│  4. Access your client portal [Go to Portal]                    │
│                                                                   │
│ [Share] [Download PDF] [Contact Photographer]                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Client Portal Wireframes

### 4.1 Login / Magic Link (`/login`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header - Minimal: Logo only]                                   │
├─────────────────────────────────────────────────────────────────┤
│ [Centered Card - Max Width 400px]                               │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ {Studio Logo}                                               │  │
│  │ Welcome Back                                                │  │
│  │ Sign in to access your galleries & bookings                │  │
│  │                                                            │  │
│  │ [Tabs: Email Link | Password | Social]                    │  │
│  │                                                            │  │
│  │ [Email Tab]                                                │  │
│  │ [Input] Email Address                                      │  │
│  │ [Send Magic Link Button]                                   │  │
│  │ {Note: "We'll send a secure link to sign in"}             │  │
│  │                                                            │  │
│  │ [Password Tab]                                             │  │
│  │ [Input] Email                                              │  │
│  │ [Input] Password  [Forgot?]                                │  │
│  │ [Sign In Button]                                           │  │
│  │                                                            │  │
│  │ [Social Tab]                                               │  │
│  │ [Google Button] [Apple Button]                             │  │
│  │                                                            │  │
│  │ Don't have an account? [Sign Up]                          │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 4.2 Client Dashboard (`/client`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Logo | [Search] [Notifications🔔 3] [Avatar Menu]      │
├─────────────────────────────────────────────────────────────────┤
│ [Sidebar - Collapsible]                    [Main Content]       │
│  ┌─────────────────────┐  ┌─────────────────────────────────┐   │
│  │ [Nav Item] Dashboard │  │ [Welcome Banner]                │   │
│  │ [Nav Item] 📅 Sessions│  │ Hi {Name}! Your next session:  │   │
│  │ [Nav Item] 🖼 Galleries│  │ {Session Card - Next Booking}  │   │
│  │ [Nav Item] 📦 Orders   │  │ [View Details] [Reschedule]    │   │
│  │ [Nav Item] 📄 Contracts│  │                               │   │
│  │ [Nav Item] 💰 Invoices │  │ [Stats Grid - 4 Columns]       │   │
│  │ [Nav Item] ⚙️ Settings │  │ ┌─────┬─────┬─────┬─────┐      │   │
│  │                       │  │ │ 📅  │ 🖼  │ 📦  │ ⭐  │      │   │
│  │ [User Info]           │  │ │ 2   │ 3   │ 1   │ 5.0 │      │   │
│  │ {Avatar} {Name}       │  │ │Sessions│Galleries│Orders│Rating│   │
│  │ {Email}               │  │ └─────┴─────┴─────┴─────┘      │   │
│  │ [Logout]              │  │                               │   │
│  └─────────────────────┘  │ [Recent Activity Feed]           │   │
│                           │  • Gallery "Wedding" ready       │   │
│          (Mobile:        │  • Order #ORD-123 shipped        │   │
│           Bottom Nav)     │  • Invoice #INV-456 due in 3d    │   │
│                           │  [View All Activity]             │   │
│                           └─────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 4.3 Proofing Gallery (`/client/galleries/[slug]`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Logo | Gallery Title | [Share] [Download] [⋮ More]    │
├─────────────────────────────────────────────────────────────────┤
│ [Gallery Toolbar] (Sticky on Scroll)                            │
│  [Filter: All ▼] [Sort: Custom ▼] [View: Grid ▼] [Zoom: - +]   │
│  [Selection Mode: OFF] → When ON: [Select All] [Clear] [Add to │
│   Album] [Download Selected]                                    │
│                                                                   │
│ [Progress Bar] 24/150 Favorites • 12/150 Rated 5★ • 8 Comments │
├─────────────────────────────────────────────────────────────────┤
│ [Masonry Grid - Infinite Scroll]                                │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│  │ [GalleryImage]             │ [GalleryImage]             │  │
│  │ {Image}                    │ {Image}                    │  │
│  │ {Hover/Active Overlay:     │ {Hover/Active Overlay:     │  │
│  │  ♡  ★  💬  ☐}              │  ♡  ★  💬  ☐}              │  │
│  │ {Favorite: ❤️ Red}         │ {Rating: ★★★★★ Gold}       │  │
│  │ {Comment Count: 3}         │ {Selected: Blue Border}    │  │
│  └──────────────┴──────────────┴──────────────┴──────────────┘  │
│  {Load More / Infinite Scroll}                                  │
├─────────────────────────────────────────────────────────────────┤
│ [Bottom Mobile Toolbar] (Fixed on Mobile)                       │
│  [♡ Favorites] [★ Rated] [💬 Comments] [☐ Select] [⬇ Download]  │
└─────────────────────────────────────────────────────────────────┘
```

**Image Detail Modal (Click on Image):**
```
┌─────────────────────────────────────────────────────────────────┐
│ [Lightbox - Fullscreen]                                         │
│  ◀ {Prev}  {Large Image}  {Next} ▶  [Close ✕]                  │
│  {Counter: 24/150}                                             │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ {Filename} • {Dimensions} • {File Size} • {EXIF: f/2.8...} │  │
│  │                                                            │  │
│  │ [♡ Add to Favorites] [★★★★★ Rate] [💬 3 Comments]         │  │
│  │                                                            │  │
│  │ [Comments Section]                                         │  │
│  │ ┌────────────────────────────────────────────────────────┐ │  │
│  │ │ {Client Avatar} {Name} • 2h ago                        │ │  │
│  │ │ "Love the lighting in this one!"                       │ │  │
│  │ │ [Reply] [👍 2]                                         │ │  │
│  │ ├────────────────────────────────────────────────────────┤ │  │
│  │ │ [Photographer Avatar] Sarah J. • 1h ago                │ │  │
│  │ │ "Thank you! The golden hour was perfect."              │ │  │
│  │ └────────────────────────────────────────────────────────┘ │  │
│  │ [Add Comment Input] [Post]                                 │  │
│  └────────────────────────────────────────────────────────────┘  │
│  [Thumbnail Strip - Horizontal Scroll]                          │
└─────────────────────────────────────────────────────────────────┘
```

### 4.4 File Delivery (`/client/galleries/[slug]/download`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                        │
├─────────────────────────────────────────────────────────────────┤
│ [Delivery Options]                                              │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Tab: Favorites (24)] [Tab: 5-Star (12)] [Tab: All (150)] │  │
│  │                                                            │  │
│  │ [Size Options]                                             │  │
│  │ ☐ Web Optimized (2MP, ~1MB each) - Good for social        │  │
│  │ ☐ Full Resolution (24MP, ~15MB each) - For printing       │  │
│  │ ☐ Original RAW (45MP, ~50MB each) - Maximum quality       │  │
│  │                                                            │  │
│  │ [Format] ☐ JPEG ☐ PNG ☐ HEIC                              │  │
│  │                                                            │  │
│  │ [Delivery Method]                                          │  │
│  │ ☐ Individual Links (Expire in 7 days)                     │  │
│  │ ☐ Single ZIP File (Streamed, no size limit)               │  │
│  │ ☐ Google Drive / Dropbox Link (If connected)              │  │
│  │                                                            │  │
│  │ [Watermark] ☐ Apply Studio Watermark (30% opacity)        │  │
│  │                                                            │  │
│  │ [Prepare Download Button - Primary]                       │  │
│  │ {Progress: "Preparing 24 files... 45% - Estimated 2 min"} │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Download History]                                               │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ Date        │ Items │ Size    │ Method  │ Status  │ Expires│  │
│  │ Jun 10, 2026│ 24    │ 2.1 GB  │ ZIP     │ Ready   │ Jun 17 │  │
│  │ Jun 5, 2026 │ 12    │ 850 MB  │ Links   │ Expired │ Jun 12 │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 4.5 Project Timeline (`/client/sessions/[id]`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Session: "Smith-Johnson Wedding" | [Edit] [Share]      │
├─────────────────────────────────────────────────────────────────┤
│ [Timeline - Vertical]                                           │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ ● BOOKED          Jun 1, 2026  ✓ Complete                 │  │
│  │   Premium Wedding Package selected                         │  │
│  │   Deposit $1,575 paid                                      │  │
│  │   [View Contract] [View Receipt]                           │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ ● CONTRACT SIGNED Jun 5, 2026  ✓ Complete                 │  │
│  │   Signed by both parties                                   │  │
│  │   [View Signed Contract]                                   │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ ● SHOOT DAY       Jun 15, 2026  ⏳ In Progress (Today)    │  │
│  │   10:00 AM - 6:00 PM • The Grand Ballroom                 │  │
│  │   Photographer: Sarah Johnson + 2nd Shooter               │  │
│  │   [Weather Forecast] [Venue Directions] [Contact Photog]  │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ ○ EDITING         Jun 16 - Jul 15  ⏸ Pending             │  │
│  │   Estimated: 30 days • 500+ images to edit                │  │
│  │   [Photographer Notes: "Culling complete, editing started"]│  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ ○ REVIEW READY    ~Jul 15  ⏸ Pending                      │  │
│  │   Gallery will be published for proofing                  │  │
│  │   You'll receive email notification                       │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ ○ DELIVERED       ~Jul 25  ⏸ Pending                      │  │
│  │   Final files delivered via secure download               │  │
│  │   30-day download window                                  │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │ ○ ARCHIVED        ~Aug 25  ⏸ Pending                      │  │
│  │   Gallery moves to cold storage                           │  │
│  │   Extended access available on request                    │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Communication Thread]                                           │
│  [Message Input] [Send]                                          │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Photographer] "Hi! Just confirming tomorrow's timeline..."│  │
│  │ [You] "Perfect, see you at 9:30 for getting ready!"       │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. Admin Dashboard Wireframes

### 5.1 Admin Layout (`/admin`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Top Bar]                                                        │
│ [Menu ☰] Studio Admin | [Search ⌘K] [Notifications🔔] [User▼]   │
├──────────┬──────────────────────────────────────────────────────┤
│          │                                                      │
│ [Sidebar]│ [Main Content]                                       │
│ ┌──────┐ │  ┌────────────────────────────────────────────────┐  │
│ │📊 Overview          │  │ [Page Header + Actions]           │  │
│ │📅 Bookings          │  │  {Title} {Subtitle} [Primary Action]│ │
│ │👥 Clients           │  ├────────────────────────────────────┤  │
│ │🖼 Galleries         │  │ [Content Area - Varies by Page]    │  │
│ │📦 Orders            │  │                                    │  │
│ │🛍 Products          │  │                                    │  │
│ │🎓 Courses           │  │                                    │  │
│ │📝 Content           │  │                                    │  │
│ │📈 Analytics         │  │                                    │  │
│ │⚙️ Settings           │  │                                    │  │
│ └──────┘ │                                    │  │
│          │                                    │  │
│ (Collapsible to icons only)                │  │
└──────────┴────────────────────────────────────┘
```

### 5.2 Bookings Calendar (`/admin/bookings`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Top Bar] [View: Month ▼] [Today] [◀ Jun 2026 ▶] [+ New Booking]│
├─────────────────────────────────────────────────────────────────┤
│ [Filters Bar]                                                   │
│  [Photographer ▼] [Status ▼] [Session Type ▼] [Search...]      │
│  [Export CSV] [Bulk Actions ▼]                                  │
├─────────────────────────────────────────────────────────────────┤
│ [Calendar Grid - Month View]                                    │
│  ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┐           │
│  │ Sun  │ Mon  │ Tue  │ Wed  │ Thu  │ Fri  │ Sat  │           │
│  ├──────┼──────┼──────┼──────┼──────┼──────┼──────┤           │
│  │      │      │  1   │  2   │  3   │  4   │  5   │           │
│  │      │      │ ●●●  │ ●●   │      │ ●    │ ●●●● │           │
│  │      │      │ W,P  │ P,C  │      │ W    │ W,P  │           │
│  │  6   │  7   │  8   │  9   │ 10   │ 11   │ 12   │           │
│  │ ●    │      │ ●●   │      │ ●    │      │ ●●   │           │
│  │ W    │      │ P,C  │      │ E    │      │ W,P  │           │
│  │      │      │      │      │      │      │      │           │
│  └──────┴──────┴──────┴──────┴──────┴──────┴──────┘           │
│  Legend: ● W=Wedding P=Portrait C=Commercial E=Event           │
│                                                                   │
│ [Day Click → Popover with Booking List]                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ June 15, 2026                              [+ Add Booking] │  │
│  │ ┌────────────────────────────────────────────────────────┐  │  │
│  │ │ 10:00-18:00 • Smith-Johnson Wedding • Sarah J.        │  │  │
│  │ │ Status: Confirmed • Balance: $4,725                    │  │  │
│  │ │ [View] [Edit] [Reschedule] [Cancel]                    │  │  │
│  │ └────────────────────────────────────────────────────────┘  │  │
│  │ ┌────────────────────────────────────────────────────────┐  │  │
│  │ │ 14:00-16:00 • Corporate Headshots • Mike R.           │  │  │
│  │ │ Status: Pending Deposit • $1,200                       │  │  │
│  │ └────────────────────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [List View Toggle] → Shows Table with Inline Editing            │
└─────────────────────────────────────────────────────────────────┘
```

### 5.3 Gallery Management (`/admin/galleries`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Galleries [+ Create Gallery] [Bulk Actions]            │
├─────────────────────────────────────────────────────────────────┤
│ [Filters] [Client ▼] [Photographer ▼] [Status ▼] [Search...]   │
├─────────────────────────────────────────────────────────────────┤
│ [Gallery Table]                                                 │
│  ┌────┬──────────────┬──────────┬─────────┬───────┬──────┬────┐ │
│  │ ☐  │ Gallery Name │ Client   │ Photog  │ Status│ Expires│ Act│ │
│  ├────┼──────────────┼──────────┼─────────┼───────┼──────┼────┤ │
│  │ ☐  │ Smith Wedding│ J. Smith │ Sarah J.│ Active│ Jun 30 │ ⋮  │ │
│  │ ☐  │ Johnson Portr│ M. Johnson│ Mike R. │ Draft │ -      │ ⋮  │ │
│  │ ☐  │ ABC Corp Event│ ABC Corp | Team    │ Expired│ May 15│ ⋮  │ │
│  └────┴──────────────┴──────────┴─────────┴───────┴──────┴────┘ │
│                                                                   │
│ [Row Actions Menu (⋮)]                                           │
│  • Edit Settings    • View Analytics    • Copy Share Link       │
│  • Regenerate Thumbs• Extend Expiry     • Archive               │
│  • Delete                                                         │
├─────────────────────────────────────────────────────────────────┤
│ [Create Gallery Modal]                                          │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ [Step 1: Basics]                                           │  │
│  │ [Input] Gallery Name *                                     │  │
│  │ [Select] Client *                                          │  │
│  │ [Select] Photographer *                                    │  │
│  │ [Select] Booking (Optional)                                │  │
│  │ [Textarea] Description                                     │  │
│  │ [Next]                                                     │  │
│  │                                                            │  │
│  │ [Step 2: Upload]                                           │  │
│  │ [Dropzone] Drag & Drop Images/Folder                       │  │
│  │ {Upload Progress: 45/200 files • 2.3 GB • 12 min remaining}│  │
│  │ [Auto-optimize: WebP, Responsive Sizes, Watermark]        │  │
│  │ [Next]                                                     │  │
│  │                                                            │  │
│  │ [Step 3: Settings]                                         │  │
│  │ [Toggle] Download Enabled  [Toggle] Originals Enabled      │  │
│  │ [Toggle] Watermark [Opacity Slider] [Position Select]      │  │
│  │ [Date Picker] Expires At  [Input] Password (Optional)      │  │
│  │ [Toggle] Comments [Toggle] Favorites [Toggle] Ratings      │  │
│  │ [Create Gallery]                                           │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

### 5.4 Analytics Dashboard (`/admin/analytics`)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Header] Analytics [Date Range: Last 30 Days ▼] [Export PDF]    │
├─────────────────────────────────────────────────────────────────┤
│ [KPI Cards]                                                     │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│  │ Revenue      │ Bookings     │ Avg Order    │ Conversion   │  │
│  │ $47,250      │ 42           │ $1,125       │ 18.5%        │  │
│  │ ↑ 12% vs prev│ ↑ 8%         │ ↑ 5%         │ ↑ 2.1%       │  │
│  └──────────────┴──────────────┴──────────────┴──────────────┘  │
│  ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│  │ Gallery Views│ Proofing Rate│ Client Ret.  │ NPS          │  │
│  │ 12,450       │ 78%          │ 35%          │ 67           │  │
│  │ ↑ 22%        │ ↑ 5%         │ ↑ 8%         │ ↑ 3          │  │
│  └──────────────┴──────────────┴──────────────┴──────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Charts Row 1]                                                  │
│  ┌──────────────────────────────┬────────────────────────────┐  │
│  │ [Revenue Chart - Line]       │ [Bookings by Type - Donut] │  │
│  │ Daily revenue + 7-day MA     │ Wedding 45%                │  │
│  │                              │ Portrait 25%               │  │
│  │                              │ Commercial 15%             │  │
│  │                              │ Event 10%                  │  │
│  │                              │ Other 5%                   │  │
│  └──────────────────────────────┴────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Charts Row 2]                                                  │
│  ┌──────────────────────────────┬────────────────────────────┐  │
│  │ [Photographer Utilization]   │ [Funnel: Visit → Book]     │  │
│  │ Sarah: 85% ████████░░        │ 10,000 Visits              │  │
│  │ Mike: 72% ███████░░░         │  2,500 Package Views       │  │
│  │ Team: 60% ██████░░░░         │    800 Date Checks         │  │
│  │                              │    450 Contract Views      │  │
│  │                              │    320 Deposits Paid       │  │
│  │                              │    280 Confirmed           │  │
│  └──────────────────────────────┴────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│ [Tables]                                                        │
│  [Top Packages] [Top Add-ons] [Referral Sources] [Geo Heatmap] │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Mobile-Specific Wireframes

### 6.1 Mobile Navigation Pattern

```
┌─────────────────────────────────┐
│ [Top Bar] Logo | [Menu ☰] [Cart]│
├─────────────────────────────────┤
│                                 │
│ [Content]                       │
│                                 │
├─────────────────────────────────┤
│ [Bottom Nav - Portal Only]      │
│ ┌─────┬─────┬─────┬─────┬─────┐ │
│ │ 🏠  │ 📅  │ 🖼  │ 📦  │ 👤  │ │
│ │Home │Sess.│Gals │Orders│Prof │ │
│ └─────┴─────┴─────┴─────┴─────┘ │
└─────────────────────────────────┘
```

### 6.2 Mobile Gallery Proofing

```
┌─────────────────────────────────┐
│ [Header] Gallery Title [⋮]      │
├─────────────────────────────────┤
│ [Toolbar - Horizontal Scroll]   │
│ [All] [Fav] [5★] [Unrated] [Sel]│
├─────────────────────────────────┤
│ [Single Column - Large Images]  │
│ ┌─────────────────────────────┐ │
│ │                             │ │
│ │     {Full Width Image}      │ │
│ │                             │ │
│ │  ♡  ★  💬  ☐  [⋮]          │ │
│ └─────────────────────────────┘ │
│ ┌─────────────────────────────┐ │
│ │                             │ │
│ │     {Next Image}            │ │
│ │                             │ │
│ │  ❤️ ★★★★★  💬 3  ☐        │ │
│ └─────────────────────────────┘ │
│ {Swipe Up/Down to Navigate}     │
├─────────────────────────────────┤
│ [Bottom Actions - Fixed]        │
│ [♡ Fav] [★ Rate] [💬 Comment]   │
│ [☐ Select] [⬇ Download]         │
└─────────────────────────────────┘
```

### 6.3 Mobile Booking Flow (Stepper)

```
┌─────────────────────────────────┐
│ [Progress: ③○○○○]  Step 3 of 6  │
├─────────────────────────────────┤
│ [Calendar - Full Width]         │
│  Jun 2026        [◀] [▶]        │
│  Su Mo Tu We Th Fr Sa           │
│        1  2  3  4  5  6         │
│   7  8  9 10 11 12 13  ●●      │
│  14 15 16 17 18 19 20  ●●      │
│  21 22 23 24 25 26 27          │
│  28 29 30                       │
│                                 │
│ [Selected: Jun 15]              │
│                                 │
│ [Time Slots - Cards]            │
│ ┌─────────────────────────────┐ │
│ │ 10:00 AM - 6:00 PM (8 hrs)  │ │
│ │ [Select]                    │ │
│ └─────────────────────────────┘ │
│ ┌─────────────────────────────┐ │
│ │ 11:00 AM - 7:00 PM (8 hrs)  │ │
│ │ [Select]                    │ │
│ └─────────────────────────────┘ │
├─────────────────────────────────┤
│ [← Back] [Next →]               │
└─────────────────────────────────┘
```

---

## 7. Component Library Reference

### 7.1 Core UI Components (shadcn/ui based)

| Component | Variants | States | Notes |
|-----------|----------|--------|-------|
| `Button` | default, destructive, outline, secondary, ghost, link | default, hover, focus, disabled, loading | `asChild` for links |
| `Input` | default, error, success | focus, disabled, invalid | With label, description, error message |
| `Select` | single, multi, searchable | open, closed, loading | Portal for dropdown |
| `Dialog` | default, alert, form | open, closed | Trap focus, escape to close |
| `Sheet` | side (left/right), bottom | open, closed | Mobile drawer |
| `DropdownMenu` | checkbox, radio, separator | open, closed | Keyboard navigation |
| `Tabs` | default, underline | active, disabled | ARIA compliant |
| `Accordion` | single, multiple | open, closed | Animated height |
| `Table` | striped, hover, bordered | loading, empty, error | Sortable, pagination |
| `Calendar` | single, range, multi | selected, disabled, today | Month/year navigation |
| `Toast` | default, success, error, warning | visible, dismissed | Stack, auto-dismiss |
| `Tooltip` | default, delay | visible, hidden | Portal, arrow |
| `Avatar` | image, fallback, shape | loading, error | Group with overlap |
| `Badge` | default, secondary, destructive, outline | - | Dot variant for status |
| `Progress` | linear, circular | indeterminate, value | Accessible label |
| `Skeleton` | text, circular, rectangular | pulsing, wave | Placeholder loading |
| `Carousel` | auto, manual, fade | playing, paused | Touch/swipe support |

### 7.2 Domain-Specific Components

| Component | Purpose | Key Props |
|-----------|---------|-----------|
| `PortfolioCard` | Portfolio grid item | image, title, category, photographer, href |
| `SessionCard` | Booking session type | icon, title, duration, price, onSelect |
| `PackageCard` | Package selection | name, price, features, selected, onSelect |
| `PackageComparison` | Pricing table | packages, features, highlightedIndex |
| `CalendarHeatmap` | Availability visualization | events, onDateSelect, selectedDate |
| `TimeSlotPicker` | Booking time selection | slots, selected, onSelect |
| `GalleryMasonry` | Proofing grid | images, onFavorite, onRate, onComment, selectionMode |
| `GalleryLightbox` | Image detail view | images, index, onClose, onNavigate |
| `ProductCard` | Shop grid item | product, variant, onAddToCart, quickView |
| `ProductGallery` | Product detail images | images, selectedIndex, onChange, zoom |
| `VariantSelector` | Product options | options, selected, onChange |
| `CartDrawer` | Slide-out cart | items, onUpdateQty, onRemove, onCheckout |
| `CheckoutForm` | Multi-step checkout | steps, onSubmit, paymentElement |
| `TimelineEvent` | Project tracking | event, status, dueDate, assignee |
| `BookingSummary` | Sidebar summary | booking, depositDue, balanceDue |
| `ContractViewer` | E-sign document | contract, onSign, signed |
| `PhotographerCard` | Team/photographer display | photographer, variant, onSelect |
| `StatCard` | Dashboard metric | label, value, change, trend, icon |

---

## 8. Responsive Breakpoints Summary

| Component | `sm` (<640) | `md` (640-768) | `lg` (768-1024) | `xl` (1024-1280) | `2xl` (>1280) |
|-----------|-------------|----------------|-----------------|------------------|---------------|
| Portfolio Grid | 1 col | 2 col | 3 col | 4 col | 5 col |
| Package Comparison | Cards | Cards | Table | Table | Table |
| Shop Grid | 1 col | 2 col | 3 col | 4 col | 5 col |
| Admin Sidebar | Bottom Nav | Collapsed | Expanded | Expanded | Expanded |
| Gallery Proofing | Single Col | 2 Col | 3 Col | 4 Col | 5 Col |
| Booking Steps | Full Screen | Full Screen | 2/3 + Sidebar | 2/3 + Sidebar | 2/3 + Sidebar |
| Dashboard Stats | 2x2 Grid | 2x2 Grid | 4 Col | 4 Col | 4 Col |
| Charts | Full Width | Full Width | 1/2 | 1/2 | 1/3 |

---

## 9. Accessibility Checklist per Page

### 9.1 Global
- [ ] Skip to main content link
- [ ] Landmark regions (header, main, footer, nav, aside)
- [ ] Focus visible on all interactive elements
- [ ] Color contrast ratios met
- [ ] Text resize up to 200% without loss of function
- [ ] Language attribute on html element

### 9.2 Gallery Proofing
- [ ] Keyboard navigation between images (arrows)
- [ ] Favorite/Rate/Comment accessible via keyboard
- [ ] Screen reader announces: "Image 24 of 150, added to favorites"
- [ ] Focus trap in lightbox
- [ ] Escape closes lightbox

### 9.3 Booking Flow
- [ ] Step indicator: `aria-current="step"`
- [ ] Form labels associated with inputs
- [ ] Error messages: `aria-live="polite"`, linked via `aria-describedby`
- [ ] Required fields marked in label, not just asterisk
- [ ] Calendar: keyboard navigation, `aria-label` on dates

### 9.4 Dashboard
- [ ] Table: `scope="col"` on headers, `scope="row"` on first cell
- [ ] Charts: text alternative, data table fallback
- [ ] Status badges: not color-only, include text/icon
- [ ] Notifications: `aria-live="polite"` region

---

## 10. Animation & Micro-interactions

| Trigger | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page transition | Fade + slide up | 200ms | ease-out |
| Modal/Dialog open | Scale 0.95→1 + fade | 150ms | ease-out |
| Sheet/Drawer slide | Transform X/Y | 250ms | ease-out |
| Toast appear | Slide in + fade | 200ms | ease-out |
| Button hover | Scale 1.02 | 100ms | ease-out |
| Button active | Scale 0.98 | 50ms | ease-out |
| Card hover | Shadow elevation + translateY(-2px) | 200ms | ease-out |
| Tab switch | Cross-fade | 150ms | ease-out |
| Accordion | Height animate | 200ms | ease-out |
| Skeleton → Content | Cross-fade | 300ms | ease-out |
| Image load | Blur up (LQIP → HQ) | 300ms | ease-out |
| Favorite toggle | Heart pop (scale 1.3→1) | 200ms | spring |
| Rating star fill | Sequential fill | 100ms each | ease-out |
| Cart drawer | Slide from right | 300ms | ease-out |
| Dropdown open | Scale 0.95→1 + fade | 100ms | ease-out |

**Reduced Motion:** All animations disabled when `prefers-reduced-motion: reduce`

---

**End of Wireframe Documentation**

*Next Steps: Convert to Figma/Sketch for visual design, then implement in code.*