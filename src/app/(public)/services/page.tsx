"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { 
  Calendar, Users, Building, Camera, Heart, 
  Baby, Briefcase, Star, Check, X, ArrowRight,
  Package, MapPin, Clock, DollarSign, Sparkles
} from "lucide-react";
import { SESSION_TYPES } from "@/lib/constants";

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<string>("WEDDING");

  const sessionTypes = Object.entries(SESSION_TYPES).filter(([key]) => 
    ["WEDDING", "PORTRAIT", "COMMERCIAL", "EVENT", "ENGAGEMENT", "FAMILY", "MATERNITY", "NEWBORN"].includes(key)
  );

  const mockPackages = {
    WEDDING: [
      {
        name: "Essential",
        price: 3000,
        duration: "6 hours",
        photographers: "1",
        images: "300+",
        gallery: "1 year",
        usb: false,
        album: false,
        engagement: false,
        featured: false,
        includes: [
          "6 hours of coverage",
          "300+ professionally edited images",
          "Online gallery (1 year access)",
          "USB drive with high-res images",
          "Print release",
        ],
        excludes: ["Second shooter", "Album", "Parent albums", "Drone coverage", "Engagement session"],
      },
      {
        name: "Premium",
        price: 5500,
        duration: "10 hours",
        photographers: "2",
        images: "600+",
        gallery: "Lifetime",
        usb: true,
        album: true,
        engagement: true,
        featured: true,
        includes: [
          "10 hours of coverage",
          "Lead + second shooter",
          "600+ professionally edited images",
          "Online gallery (lifetime access)",
          "Custom USB drive",
          "Premium wedding album (20 spreads)",
          "Engagement session (2 hours)",
          "Print release",
        ],
        excludes: ["Parent albums", "Drone coverage", "Raw files"],
      },
      {
        name: "Luxury",
        price: 8500,
        duration: "12+ hours",
        photographers: "3",
        images: "1000+",
        gallery: "Lifetime",
        usb: true,
        album: true,
        engagement: true,
        featured: false,
        includes: [
          "12+ hours of coverage",
          "Lead + 2nd shooter + assistant",
          "1000+ professionally edited images",
          "Online gallery (lifetime access)",
          "Custom USB + Cloud backup",
          "Heirloom wedding album (30 spreads)",
          "2 Parent albums",
          "Engagement session (2 hours)",
          "Bridal session (2 hours)",
          "Drone coverage",
          "Same-day edit slideshow",
          "Print release",
        ],
        excludes: [],
      },
    ],
    PORTRAIT: [
      {
        name: "Mini Session",
        price: 300,
        duration: "30 minutes",
        photographers: "1",
        images: "20+",
        gallery: "30 days",
        usb: false,
        prints: false,
        featured: false,
        includes: [
          "30 minutes of shooting",
          "20+ edited images",
          "Online gallery (30 days)",
          "Print release",
        ],
      },
      {
        name: "Standard",
        price: 500,
        duration: "1 hour",
        photographers: "1",
        images: "50+",
        gallery: "1 year",
        usb: true,
        prints: true,
        featured: true,
        includes: [
          "1 hour of shooting",
          "50+ edited images",
          "Online gallery (1 year)",
          "USB drive",
          "5x7 prints (5)",
        ],
      },
      {
        name: "Extended",
        price: 800,
        duration: "2 hours",
        photographers: "1",
        images: "100+",
        gallery: "Lifetime",
        usb: true,
        prints: true,
        featured: false,
        includes: [
          "2 hours of shooting",
          "100+ edited images",
          "Online gallery (lifetime)",
          "USB drive",
          "8x10 prints (5)",
          "Outfit changes included",
        ],
      },
    ],
    COMMERCIAL: [
      {
        name: "Half Day",
        price: 1500,
        duration: "4 hours",
        photographers: "1",
        images: "100+",
        gallery: "1 year",
        license: "Commercial",
        featured: true,
        includes: [
          "4 hours of shooting",
          "100+ retouched images",
          "Commercial usage license",
          "Online delivery",
          "Basic retouching",
        ],
      },
      {
        name: "Full Day",
        price: 4000,
        duration: "8 hours",
        photographers: "1",
        images: "200+",
        gallery: "Lifetime",
        license: "Full Commercial",
        featured: false,
        includes: [
          "8 hours of shooting",
          "200+ retouched images",
          "Full commercial usage rights",
          "Online + USB delivery",
          "Advanced retouching",
          "Color grading",
        ],
      },
    ],
    EVENT: [
      {
        name: "Hourly Rate",
        price: 300,
        duration: "Per hour",
        photographers: "1",
        images: "50+/hr",
        gallery: "1 year",
        featured: true,
        includes: [
          "Per hour of coverage",
          "50+ edited images per hour",
          "Online gallery (1 year)",
          "Print release",
        ],
      },
      {
        name: "Full Day",
        price: 2200,
        duration: "8+ hours",
        photographers: "2",
        images: "500+",
        gallery: "Lifetime",
        featured: false,
        includes: [
          "8+ hours of coverage",
          "Lead + second shooter",
          "500+ edited images",
          "Online gallery (lifetime)",
          "USB drive",
          "Print release",
        ],
      },
    ],
    ENGAGEMENT: [
      {
        name: "Standard",
        price: 400,
        duration: "1 hour",
        photographers: "1",
        images: "50+",
        gallery: "1 year",
        featured: true,
        includes: [
          "1 hour of shooting",
          "50+ edited images",
          "Online gallery (1 year)",
          "USB drive",
          "Print release",
        ],
      },
      {
        name: "Extended",
        price: 600,
        duration: "2 hours",
        photographers: "1",
        images: "100+",
        gallery: "Lifetime",
        featured: false,
        includes: [
          "2 hours of shooting",
          "100+ edited images",
          "Online gallery (lifetime)",
          "USB drive",
          "Outfit change included",
          "Print release",
        ],
      },
    ],
  };

  const packages = mockPackages[activeTab as keyof typeof mockPackages] || [];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Services & Pricing</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your session. All packages include professional editing and online gallery delivery.
          </p>
        </div>
      </section>

      {/* Session Type Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8 justify-center" role="tablist">
            {Object.entries(SESSION_TYPES).filter(([key]) => 
              ["WEDDING", "PORTRAIT", "COMMERCIAL", "EVENT", "ENGAGEMENT", "FAMILY", "MATERNITY", "NEWBORN"].includes(key)
            ).map(([key, config]) => (
              <Button
                key={key}
                role="tab"
                aria-selected={activeTab === key}
                variant={activeTab === key ? "default" : "outline"}
                className="gap-2 px-4 py-2"
                onClick={() => setActiveTab(key)}
              >
                <span>{config.icon}</span>
                {config.label}
              </Button>
            ))}
          </div>

          {/* Package Comparison Table (Desktop) */}
          <div className="hidden lg:block overflow-x-auto mb-8">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-semibold">Feature</th>
                  {packages.map((pkg) => (
                    <th key={pkg.name} className="text-center p-4 font-semibold">
                      <div className={cn("relative", pkg.featured && "bg-primary/5")}>
                        {pkg.featured && (
                          <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                            <Badge className="bg-amber-500 text-white text-xs">Most Popular</Badge>
                          </div>
                        )}
                        <div className={cn("font-medium text-lg", pkg.featured && "text-primary")}>{pkg.name}</div>
                        <div className="text-2xl font-bold mt-1">${pkg.price}</div>
                        <div className="text-sm text-muted-foreground">{pkg.duration}</div>
                        {pkg.featured && <Star className="h-4 w-4 text-amber-500 mx-auto mt-1" />}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 font-medium">Duration</td>
                  {packages.map((pkg) => (
                    <td key={pkg.name} className="text-center p-4">{pkg.duration}</td>
                  ))}
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 font-medium">Photographers</td>
                  {packages.map((pkg) => (
                    <td key={pkg.name} className="text-center p-4">{pkg.photographers}</td>
                  ))}
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 font-medium">Edited Images</td>
                  {packages.map((pkg) => (
                    <td key={pkg.name} className="text-center p-4">{pkg.images}</td>
                  ))}
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 font-medium">Online Gallery</td>
                  {packages.map((pkg) => (
                    <td key={pkg.name} className="text-center p-4">{pkg.gallery}</td>
                  ))}
                </tr>
                {packages.every(p => "usb" in p) && (
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">USB Drive</td>
                    {packages.map((pkg: any) => (
                      <td key={pkg.name} className="text-center p-4">
                        {pkg.usb ? <Check className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />}
                      </td>
                    ))}
                  </tr>
                )}
                {packages.every(p => "album" in p) && (
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">Album</td>
                    {packages.map((pkg: any) => (
                      <td key={pkg.name} className="text-center p-4">
                        {pkg.album ? <Check className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />}
                      </td>
                    ))}
                  </tr>
                )}
                {packages.every(p => "engagement" in p) && (
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">Engagement Session</td>
                    {packages.map((pkg: any) => (
                      <td key={pkg.name} className="text-center p-4">
                        {pkg.engagement ? <Check className="h-5 w-5 text-green-500 mx-auto" /> : <X className="h-5 w-5 text-muted-foreground mx-auto" />}
                      </td>
                    ))}
                  </tr>
                )}
                {packages.every(p => "license" in p) && (
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">Usage License</td>
                    {packages.map((pkg: any) => (
                      <td key={pkg.name} className="text-center p-4">{pkg.license}</td>
                    ))}
                  </tr>
                )}
                <tr>
                  <td className="p-4 font-medium">Price</td>
                  {packages.map((pkg) => (
                    <td key={pkg.name} className="text-center p-4 font-bold text-lg">${pkg.price.toLocaleString()}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4"></td>
                  {packages.map((pkg) => (
                    <td key={pkg.name} className="p-4 text-center">
                      <Button 
                        className="w-full" 
                        variant={pkg.featured ? "default" : "outline"}
                        size="lg"
                      >
                        {pkg.featured ? "Most Popular" : "Select Package"}
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Package Cards */}
          <div className="lg:hidden space-y-6">
            {packages.map((pkg) => (
              <Card key={pkg.name} className={cn("relative overflow-hidden", pkg.featured && "ring-2 ring-primary")}>
                {pkg.featured && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/50" />
                )}
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{pkg.name}</CardTitle>
                      <p className="text-muted-foreground mt-1">{pkg.duration}</p>
                    </div>
                    {pkg.featured && (
                      <Badge className="bg-amber-500 text-white">Most Popular</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-3xl font-bold">${pkg.price.toLocaleString()}</span>
                    <span className="text-muted-foreground">{pkg.duration}</span>
                  </div>
                  <ul className="space-y-2">
                    {pkg.includes?.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={pkg.featured ? "default" : "outline"} size="lg">
                    {pkg.featured ? "Most Popular" : "Select This Package"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Popular Add-ons */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Popular Add-ons</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Second Shooter", price: 500, icon: "📷", desc: "Additional photographer for different angles" },
                { name: "Drone Coverage", price: 300, icon: "🚁", desc: "Aerial photos and video" },
                { name: "Rush Delivery", price: 400, icon: "⚡", desc: "Expedited editing (2 weeks)" },
                { name: "Premium Album", price: 800, icon: "📖", desc: "Handcrafted leather album" },
                { name: "Parent Albums", price: 400, icon: "👨‍👩‍👧‍👦", desc: "Duplicate 8x8 albums for parents" },
                { name: "Extra Hours", price: 300, icon: "⏰", desc: "Additional coverage per hour" },
                { name: "RAW Files", price: 500, icon: "💾", desc: "All original RAW files delivered" },
                { name: "Same-Day Edit", price: 350, icon: "🎬", desc: "Slideshow ready at reception" },
              ].map((addon) => (
                <Card key={addon.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{addon.icon}</div>
                    <h3 className="font-semibold text-lg mb-1">{addon.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{addon.desc}</p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-2xl font-bold">${addon.price}</span>
                      <Button variant="outline" size="sm">Add</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="w-full max-w-3xl">
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1">
                  <AccordionTrigger>How far in advance should I book?</AccordionTrigger>
                  <AccordionContent>
                    We recommend booking 6-12 months in advance for weddings, and 2-3 months for other sessions. Popular dates fill up quickly, especially during peak season (May-October).
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>What's included in the deposit?</AccordionTrigger>
                  <AccordionContent>
                    The 25% deposit secures your date and covers pre-production planning, location scouting, and timeline coordination. The balance is due 30 days before your session.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Can I customize a package?</AccordionTrigger>
                  <AccordionContent>
                    Absolutely! All packages can be customized with add-ons. We also offer custom quotes for unique requirements. Contact us to discuss your specific needs.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>What is your cancellation policy?</AccordionTrigger>
                  <AccordionContent>
                    Full refund if cancelled 30+ days before event. 50% refund 14-30 days. No refund within 14 days. Rescheduling is free if requested 14+ days before; $100 fee within 14 days.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger>Do you travel for sessions?</AccordionTrigger>
                  <AccordionContent>
                    Yes! All photographers travel within a 50-100 mile radius (varies by photographer). Travel fees apply beyond local area. Destination weddings and sessions are welcome - contact us for a custom quote.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6">
                  <AccordionTrigger>How long until I receive my photos?</AccordionTrigger>
                  <AccordionContent>
                    Standard delivery is 30 days for portraits and 45-60 days for weddings. Rush delivery (2 weeks) is available as an add-on. You'll receive a preview gallery within 1 week.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-12 pb-12">
                <h2 className="text-3xl font-bold mb-4">Ready to Book?</h2>
                <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                  Limited dates available for 2026. Secure your preferred date today with a 25% deposit.
                </p>
                <Button size="lg" variant="secondary" className="gap-2" asChild>
                  <a href="/book">Check Availability <ArrowRight className="h-4 w-4" /></a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}