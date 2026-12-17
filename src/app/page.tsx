import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Camera, Award, Users, Star } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/50" />
          <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
          {/* In production, replace with actual video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/hero-poster.jpg"
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Content */}
        <div className="relative z-10 container-padding px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white/90 text-sm font-medium mb-8 animate-in">
              <Camera className="w-4 h-4" />
              Accepting bookings for 2026 • Limited dates available
            </span>
            
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-6 animate-in delay-100">
              Studio 2.0
            </h1>
            
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-in delay-200">
              Professional photography & videography studio. Book sessions, browse portfolio, shop prints & presets.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in delay-300">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/book">
                  Book a Session
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10" asChild>
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 border-y border-border bg-muted/30">
        <div className="container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-in">
              <div className="font-display text-4xl sm:text-5xl font-bold text-primary mb-2">10+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div className="animate-in delay-100">
              <div className="font-display text-4xl sm:text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Weddings Captured</div>
            </div>
            <div className="animate-in delay-200">
              <div className="font-display text-4xl sm:text-5xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Awards Won</div>
            </div>
            <div className="animate-in delay-300">
              <div className="font-display text-4xl sm:text-5xl font-bold text-primary mb-2">4.9★</div>
              <div className="text-muted-foreground">Client Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="section-spacing">
        <div className="container-padding">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium">Recent Work</h2>
              <p className="text-muted-foreground mt-1">A selection of our latest projects</p>
            </div>
            <Button variant="ghost" asChild>
              <Link href="/portfolio">View All Work <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>

          <div className="masonry" style={{ columnCount: 1 }}>
            {[
              { category: "Wedding", title: "Sarah & James", photographer: "Sarah Johnson", image: "/portfolio/wedding-1.jpg" },
              { category: "Portrait", title: "Executive Headshots", photographer: "Mike Chen", image: "/portfolio/portrait-1.jpg" },
              { category: "Commercial", title: "Product Launch", photographer: "Emma Davis", image: "/portfolio/commercial-1.jpg" },
              { category: "Event", title: "Annual Gala", photographer: "Sarah Johnson", image: "/portfolio/event-1.jpg" },
            ].map((item, index) => (
              <Link
                key={index}
                href="/portfolio/wedding-1"
                className="relative group break-inside-avoid mb-4 overflow-hidden rounded-xl animate-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-portrait relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/90 backdrop-blur rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-medium text-lg">{item.title}</h3>
                  <p className="text-sm text-white/80">by {item.photographer}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-spacing bg-muted/30">
        <div className="container-padding">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-medium">Our Services</h2>
            <p className="text-muted-foreground mt-1">Specialized photography for every occasion</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "💍", title: "Weddings", description: "Full-day coverage from preparation to reception", price: "From $3,000", href: "/services/weddings" },
              { icon: "👤", title: "Portraits", description: "Individual, family, maternity & newborn sessions", price: "From $300", href: "/services/portraits" },
              { icon: "🏢", title: "Commercial", description: "Brand, product, real estate & corporate photography", price: "From $1,500", href: "/services/commercial" },
              { icon: "🎉", title: "Events", description: "Corporate events, parties, conferences & galas", price: "From $250/hr", href: "/services/events" },
            ].map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="group bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-medium text-xl mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{service.price}</span>
                  <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-spacing">
        <div className="container-padding">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-medium">What Clients Say</h2>
            <p className="text-muted-foreground mt-1">Don't just take our word for it</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                quote: "Sarah captured our wedding day perfectly. The photos are timeless and emotional - we'll treasure them forever.",
                author: "Emily & James",
                session: "Wedding • June 2025",
                rating: 5,
              },
              {
                quote: "The most professional and fun portrait session I've ever had. Mike made everyone comfortable and the results are stunning.",
                author: "The Rodriguez Family",
                session: "Family Portraits • March 2025",
                rating: 5,
              },
              {
                quote: "Our product launch photos exceeded expectations. Emma understood our brand vision and delivered exactly what we needed.",
                author: "TechStart Inc.",
                session: "Commercial • January 2025",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">"{testimonial.quote}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.session}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-primary text-primary-foreground">
        <div className="container-padding text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-medium mb-4">
            Ready to Book Your Session?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Limited dates available for 2026. Secure your preferred date today with a 25% deposit.
          </p>
          <Button size="lg" variant="secondary" className="gap-2" asChild>
            <Link href="/book">
              Check Availability
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-spacing">
        <div className="container-padding">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-medium mb-2">Stay Inspired</h2>
            <p className="text-muted-foreground mb-6">Get photography tips, behind-the-scenes, and exclusive offers</p>
            <form className="flex flex-col sm:flex-row gap-3" action="/api/newsletter" method="POST">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-ring"
                required
              />
              <Button type="submit">Subscribe</Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3">
              No spam, unsubscribe anytime. <a href="/privacy" className="underline">Privacy Policy</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}