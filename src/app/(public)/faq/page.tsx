"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Calendar, Camera, DollarSign, Clock, MapPin, 
  Shield, CheckCircle, XCircle, ArrowRight,
  Search, Filter, ChevronDown, ChevronUp
} from "lucide-react";
import { format } from "@/lib/utils";

const faqs = [
  {
    category: "Booking & Scheduling",
    items: [
      {
        question: "How far in advance should I book my session?",
        answer: "We recommend booking 6-12 months in advance for weddings, 2-3 months for portraits and commercial sessions, and 1-2 months for events. Popular dates (especially Saturdays in peak season May-October) fill up quickly. However, we sometimes have availability for last-minute bookings, so it's always worth checking!"
      },
      {
        question: "What is your booking process?",
        answer: "Our booking process is simple: 1) Choose your session type and package, 2) Select your preferred date and time, 3) Fill out the booking form with event details, 4) Review and e-sign the contract, 5) Pay the 25% deposit to secure your date. You'll receive immediate confirmation and access to your client portal."
      },
      {
        question: "Can I book a session for a specific photographer?",
        answer: "Yes! You can select your preferred photographer during the booking process. If your preferred photographer is unavailable on your date, we'll suggest the best available match based on your session type and style preferences. You can also choose 'Any Available' and we'll assign the best match."
      },
      {
        question: "What if I need to reschedule or cancel?",
        answer: "We understand plans change. You can reschedule or cancel through your client portal. Our policy: Full refund if cancelled 30+ days before the event, 50% refund 14-30 days before, no refund within 14 days. One free reschedule if requested 14+ days before; $100 fee within 14 days. All changes are managed through your client portal."
      },
      {
        question: "Do you travel for sessions?",
        answer: "Yes! All photographers travel within a 50-100 mile radius (varies by photographer). Travel fees apply beyond the local area. Destination weddings and sessions are welcome - we've photographed weddings across the US and internationally. Contact us for a custom travel quote."
      },
    ],
  },
  {
    category: "Pricing & Payments",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, Mastercard, Amex, Discover), Apple Pay, Google Pay, and bank transfers. Deposits are paid securely through Stripe. Payment plans are available for weddings and larger commercial projects."
      },
      {
        question: "Is the deposit refundable?",
        answer: "The 25% deposit is non-refundable as it secures your date and covers pre-production work. However, if we need to cancel due to photographer illness or emergency, you'll receive a full refund including the deposit."
      },
      {
        question: "Do you offer payment plans?",
        answer: "Yes! For weddings and commercial projects over $3,000, we offer flexible payment plans. You can pay the deposit upfront and split the balance into 2-3 payments leading up to your event date. Contact us to set up a custom payment plan."
      },
      {
        question: "Are there any hidden fees?",
        answer: "No hidden fees! Our package prices are all-inclusive for the services listed. Additional costs may include: travel fees beyond local area, extra hours beyond package duration, rush delivery fees, and optional add-ons (albums, prints, second shooter, etc.). All potential costs are discussed upfront."
      },
      {
        question: "Do you offer discounts?",
        answer: "We offer a 10% discount for booking multiple sessions (e.g., engagement + wedding), a 5% discount for off-season weddings (November-March), and special rates for non-profit organizations. We also have a referral program - refer a friend who books and you both get $100 credit!"
      },
    ],
  },
  {
    category: "Session Details",
    items: [
      {
        question: "How many photos will I receive?",
        answer: "It depends on your package and session type. Weddings typically receive 500-1000+ edited images, portraits 50-100+, commercial 100-200+, events 50+ per hour. We deliver all images that meet our quality standards - no arbitrary limits."
      },
      {
        question: "How long until I receive my photos?",
        answer: "Standard delivery times: Weddings 30-60 days, Portraits 14-21 days, Commercial 14-21 days, Events 14 days. Rush delivery (2 weeks for weddings, 1 week for portraits) is available as an add-on. You'll receive a preview gallery (10-20 images) within 1 week of your session."
      },
      {
        question: "Do you provide RAW files?",
        answer: "RAW files are not included in standard packages but can be purchased as an add-on ($500). We deliver high-resolution edited JPEGs suitable for printing up to 24x36 inches. RAW files require specialized software and are not print-ready without editing."
      },
      {
        question: "Can I request specific edits or styles?",
        answer: "Absolutely! We include 2-3 rounds of revisions (depending on package) where you can request adjustments to color, exposure, cropping, or specific retouching. We also offer custom editing styles (light & airy, dark & moody, film look, etc.) - just let us know your preference!"
      },
      {
        question: "What if it rains on my session day?",
        answer: "We embrace all weather! Rain can create beautiful, unique photos. We bring clear umbrellas and have backup indoor locations scouted. If weather is dangerous (lightning, extreme winds), we'll reschedule at no additional cost. Your safety and comfort come first."
      },
    ],
  },
  {
    category: "Delivery & Products",
    items: [
      {
        question: "How do I access my photos?",
        answer: "All photos are delivered through your secure client portal. You'll receive an email notification when your gallery is ready. You can view, favorite, rate, comment, share, and download images directly from the portal. Galleries are accessible for 30 days (extendable)."
      },
      {
        question: "Can I order prints and albums through you?",
        answer: "Yes! We offer professional printing services through our shop: fine art prints, canvas, metal prints, albums, frames, and USB drives. You can order directly from your gallery or the shop. We use professional labs (Hahnemühle, Miller's, White House Custom Color) for archival quality."
      },
      {
        question: "Can I share my gallery with family and friends?",
        answer: "Yes! You can generate secure share links with customizable permissions (view only, download, comment, favorite). You can set expiration dates and password protection. Perfect for sharing with family who can't attend the event."
      },
      {
        question: "What file formats and resolutions do you deliver?",
        answer: "Standard delivery: High-resolution JPEGs (300 DPI, suitable for printing up to 24x36). Web-optimized versions for social media are also included. Original RAW files available as add-on. All files are color-corrected and ready for printing."
      },
      {
        question: "How long do I have to download my photos?",
        answer: "Standard gallery access is 30 days from delivery. You can extend for an additional fee. We recommend downloading all files within the first week. We also offer cloud backup storage as an add-on for long-term archival."
      },
    ],
  },
  {
    category: "General",
    items: [
      {
        question: "Are you insured?",
        answer: "Yes, we carry comprehensive general liability insurance ($2M) and equipment insurance. We can provide a certificate of insurance upon request, which many venues require."
      },
      {
        question: "Do you have backup equipment?",
        answer: "Absolutely. Every photographer carries dual camera bodies, multiple lenses, dual flash systems, and backup memory cards. We also have backup photographers on call for emergencies."
      },
      {
        question: "Can I provide a shot list?",
        answer: "Yes! We encourage you to share a shot list of must-have photos (family groupings, specific details, special moments). We'll incorporate it into our timeline and ensure nothing is missed. We also have a standard shot list we use as a baseline."
      },
      {
        question: "Do you offer videography services?",
        answer: "We specialize in photography but partner with trusted videographers for clients who want both. We can recommend videographers whose style complements ours and coordinate scheduling. Video packages are priced separately."
      },
      {
        question: "How do I leave a review?",
        answer: "After your gallery is delivered, you'll receive an email invitation to leave a review. Reviews help us improve and help future clients make informed decisions. We appreciate every review and respond to all of them!"
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about booking, sessions, pricing, and more.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Type to search..."
              className="pl-12 py-4 text-lg"
            />
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            {faqs.map((category) => (
              <div key={category.category} className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {getCategoryIcon(category.category)}
                  </div>
                  <h2 className="text-2xl font-bold">{category.category}</h2>
                </div>
                <div className="space-y-3">
                  {category.items.map((faq, index) => (
                    <Accordion key={`${category.category}-${index}`} type="single" collapsible className="w-full">
                      <AccordionItem value={`${category.category}-${index}`}>
                        <AccordionTrigger className="text-left py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Still have questions? */}
          <div className="mt-16 text-center">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
                <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
                  Can't find the answer you're looking for? We're here to help.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" variant="secondary" className="gap-2" asChild>
                    <a href="/contact">Contact Us</a>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                    <a href="/book">Book a Consultation</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

function getCategoryIcon(category: string) {
  switch (category) {
    case "Booking & Scheduling": return <Calendar className="h-5 w-5 text-primary" />;
    case "Pricing & Payments": return <DollarSign className="h-5 w-5 text-primary" />;
    case "Session Details": return <Camera className="h-5 w-5 text-primary" />;
    case "Delivery & Products": return <Shield className="h-5 w-5 text-primary" />;
    case "General": return <Shield className="h-5 w-5 text-primary" />;
    default: return <Shield className="h-5 w-5 text-primary" />;
  }
}