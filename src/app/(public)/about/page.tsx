"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { 
  Camera, Award, Heart, Users, Star, 
  Calendar, MapPin, Clock, Target, 
  Zap, Shield, Palette, Sparkles, Check
} from "lucide-react";
import { format } from "@/lib/utils";

const mockTeam = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Lead Photographer & Founder",
    bio: "Award-winning wedding and portrait photographer with over 12 years of experience. Known for capturing authentic moments and creating timeless images. Published in Vogue, Martha Stewart Weddings, and The Knot.",
    shortBio: "Award-winning wedding & portrait photographer",
    avatar: "/avatars/sarah.jpg",
    specialties: ["WEDDING", "PORTRAIT", "ENGAGEMENT", "FAMILY"],
    experienceYears: 12,
    baseLocation: "New York, NY",
    socialLinks: {
      instagram: "sarahjohnsonphoto",
      website: "sarahjohnson.com",
      facebook: "sarahjohnsonphotography",
    },
    awards: ["Fearless Photographer Award 2023", "Junebug Weddings Best of 2022", "The Knot Best of Weddings 2021-2024"],
  },
  {
    id: "2",
    name: "Mike Chen",
    role: "Commercial & Product Photographer",
    bio: "Commercial and product photographer specializing in brand storytelling. Worked with Fortune 500 companies and startups alike. Expert in studio lighting, product styling, and post-production workflows.",
    shortBio: "Commercial & product photographer",
    avatar: "/avatars/mike.jpg",
    specialties: ["COMMERCIAL", "PRODUCT", "REAL_ESTATE", "HEADSHOT"],
    experienceYears: 8,
    baseLocation: "Los Angeles, CA",
    socialLinks: {
      instagram: "mikechenphoto",
      website: "mikechen.com",
      linkedin: "mikechenphoto",
    },
    awards: ["Communication Arts Photography Annual 2023", "American Photography 39"],
  },
  {
    id: "3",
    name: "Emma Davis",
    role: "Event & Documentary Photographer",
    bio: "Event and documentary photographer with a photojournalistic approach. Capturing the energy and emotion of every event. Experienced in corporate events, galas, conferences, and non-profit documentation.",
    shortBio: "Event & documentary photographer",
    avatar: "/avatars/emma.jpg",
    specialties: ["EVENT", "WEDDING", "COMMERCIAL"],
    experienceYears: 6,
    baseLocation: "Chicago, IL",
    socialLinks: {
      instagram: "emmadavisphoto",
      website: "emmadavis.com",
    },
    awards: ["PDN Photo Annual 2022", "National Press Photographers Association Award"],
  },
];

const stats = [
  { value: "12+", label: "Years Experience", icon: Calendar },
  { value: "500+", label: "Weddings Captured", icon: Heart },
  { value: "50+", label: "Awards Won", icon: Award },
  { value: "4.9★", label: "Client Rating", icon: Star },
  { value: "100%", label: "Client Satisfaction", icon: Heart },
  { value: "3", label: "Photographers", icon: Users },
];

const values = [
  { title: "Authentic Moments", description: "We capture real emotions, not staged poses. The best photos happen naturally.", icon: Heart },
  { title: "Artistic Excellence", description: "Every image is crafted with attention to light, composition, and storytelling.", icon: Palette },
  { title: "Client Experience", description: "From booking to delivery, we ensure a seamless, stress-free experience.", icon: Sparkles },
  { title: "Technical Mastery", description: "Top-tier equipment and expertise ensure the highest quality results.", icon: Zap },
  { title: "Timeless Quality", description: "Photos that look beautiful today and will be treasured for generations.", icon: Shield },
  { title: "Personal Connection", description: "We get to know you, so your photos reflect who you truly are.", icon: Target },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary/50" />
        <div className="absolute inset-0 bg-[url('/about-pattern.svg')] opacity-10" />
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white/90 text-sm font-medium mb-8">
            <Camera className="w-4 h-4" />
            Established 2014 • 12+ Years of Excellence
          </span>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-6">
            Studio 2.0
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto mb-10">
            Professional photography & videography studio. Book sessions, browse portfolio, shop prints & presets.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/book" className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-white/90 transition-colors">
              Book a Session
            </a>
            <a href="/portfolio" className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors">
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="font-display text-4xl sm:text-5xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2 mb-6">Founded on a Passion for Authentic Moments</h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Studio was founded in 2014 by Sarah Johnson with a simple mission: to capture authentic moments 
                  that tell real stories. What started as a one-person operation shooting weddings on weekends 
                  has grown into a full-service studio with a team of three specialized photographers.
                </p>
                <p>
                  We believe the best photographs come from genuine connections. That's why we take the time to 
                  know our clients, understand their vision, and create an environment where authentic moments 
                  happen naturally. Whether it's a wedding day, a corporate headshot, or a family portrait, 
                  we approach every session with the same dedication to authenticity and artistic excellence.
                </p>
                <p>
                  Today, we've had the privilege of documenting over 500 weddings, countless portraits, 
                  commercial campaigns for global brands, and events of all sizes. Our work has been featured 
                  in leading publications and recognized with over 50 industry awards.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img 
                  src="/about/studio-team.jpg" 
                  alt="Studio team at work" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-sm">
                <h3 className="font-semibold mb-2">Our Approach</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Authentic over posed</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Light-driven photography</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Storytelling focus</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-green-500" /> Client-first experience</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2 mb-4">What We Stand For</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">These principles guide every session, every image, and every client interaction.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Team</span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2 mb-4">Meet the Photographers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Each photographer brings unique expertise and artistic vision to every session.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {mockTeam.map((member) => (
              <Card key={member.id} className="overflow-hidden">
                <div className="aspect-square relative overflow-hidden">
                  <img 
                    src={member.avatar} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-semibold">{member.name}</h3>
                    <p className="text-sm text-white/80">{member.role}</p>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.shortBio}</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.slice(0, 3).map((s) => (
                      <Badge key={s} variant="secondary" className="text-xs">
                        {s.charAt(0) + s.slice(1).toLowerCase()}
                      </Badge>
                    ))}
                    {member.specialties.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{member.specialties.length - 3} more
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {member.experienceYears}+ years</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {member.baseLocation}</span>
                  </div>
                  {member.awards.length > 0 && (
                    <div className="pt-4 border-t">
                      <p className="text-xs font-medium text-muted-foreground mb-2">Awards & Recognition</p>
                      <div className="space-y-1">
                        {member.awards.slice(0, 2).map((award) => (
                          <p key={award} className="text-xs text-muted-foreground flex items-center gap-1">
                            <Award className="h-3 w-3" /> {award}
                          </p>
                        ))}
                        {member.awards.length > 2 && (
                          <p className="text-xs text-muted-foreground">+{member.awards.length - 2} more</p>
                        )}
                      </div>
                      </div>
                    )}
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-medium mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Let's create something beautiful. Book a session, ask a question, or just say hello.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="gap-2" asChild>
              <a href="/book">Book a Session</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}