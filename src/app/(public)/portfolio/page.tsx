"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  Search, Filter, Grid, Layout, ChevronLeft, ChevronRight,
  Camera, Heart, Share2, Download, Eye, Calendar, MapPin, User,
  Star, MessageCircle, X
} from "lucide-react";
import { format } from "@/lib/utils";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  photographer: string;
  photographerName: string;
  coverImage: string;
  galleryImages: string[];
  description: string;
  date: string;
  featured: boolean;
}

export default function PortfolioPage() {
  const [viewMode, setViewMode] = useState<"masonry" | "grid" | "list">("masonry");
  const [filter, setFilter] = useState<"all" | string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);

  const mockPortfolio: PortfolioItem[] = [
    {
      id: "1",
      title: "Sarah & James Wedding",
      category: "WEDDING",
      photographer: "1",
      photographerName: "Sarah Johnson",
      coverImage: "/portfolio/wedding-1.jpg",
      galleryImages: ["/portfolio/wedding-1-1.jpg", "/portfolio/wedding-1-2.jpg", "/portfolio/wedding-1-3.jpg"],
      description: "Beautiful outdoor wedding at The Grand Ballroom",
      date: "2025-06-15",
      featured: true,
    },
    {
      id: "2",
      title: "Executive Headshots - TechStart",
      category: "COMMERCIAL",
      photographer: "2",
      photographerName: "Mike Chen",
      coverImage: "/portfolio/commercial-1.jpg",
      galleryImages: ["/portfolio/commercial-1-1.jpg", "/portfolio/commercial-1-2.jpg"],
      description: "Corporate headshots for TechStart leadership team",
      date: "2025-03-20",
      featured: true,
    },
    {
      id: "3",
      title: "Rodriguez Family Portraits",
      category: "PORTRAIT",
      photographer: "1",
      photographerName: "Sarah Johnson",
      coverImage: "/portfolio/portrait-1.jpg",
      galleryImages: ["/portfolio/portrait-1-1.jpg", "/portfolio/portrait-1-2.jpg", "/portfolio/portrait-1-3.jpg"],
      description: "Family session at Central Park during golden hour",
      date: "2025-04-10",
      featured: false,
    },
    {
      id: "4",
      title: "Annual Gala - TechStart",
      category: "EVENT",
      photographer: "3",
      photographerName: "Emma Davis",
      coverImage: "/portfolio/event-1.jpg",
      galleryImages: ["/portfolio/event-1-1.jpg", "/portfolio/event-1-2.jpg"],
      description: "Annual company gala with 200+ attendees",
      date: "2025-01-25",
      featured: false,
    },
    {
      id: "5",
      title: "Emily & James Engagement",
      category: "ENGAGEMENT",
      photographer: "1",
      photographerName: "Sarah Johnson",
      coverImage: "/portfolio/engagement-1.jpg",
      galleryImages: ["/portfolio/engagement-1-1.jpg", "/portfolio/engagement-1-2.jpg"],
      description: "Sunset engagement session at Brooklyn Bridge",
      date: "2025-05-05",
      featured: true,
    },
    {
      id: "6",
      title: "Product Launch - NewTech",
      category: "COMMERCIAL",
      photographer: "2",
      photographerName: "Mike Chen",
      coverImage: "/portfolio/commercial-2.jpg",
      galleryImages: ["/portfolio/commercial-2-1.jpg"],
      description: "Product photography for NewTech device launch",
      date: "2025-02-14",
      featured: false,
    },
    {
      id: "7",
      title: "Maternity Session - Thompson",
      category: "MATERNITY",
      photographer: "1",
      photographerName: "Sarah Johnson",
      coverImage: "/portfolio/maternity-1.jpg",
      galleryImages: ["/portfolio/maternity-1-1.jpg", "/portfolio/maternity-1-2.jpg"],
      description: "Outdoor maternity session at golden hour",
      date: "2025-07-20",
      featured: false,
    },
    {
      id: "8",
      title: "Newborn Session - Baby Ava",
      category: "NEWBORN",
      photographer: "3",
      photographerName: "Emma Davis",
      coverImage: "/portfolio/newborn-1.jpg",
      galleryImages: ["/portfolio/newborn-1-1.jpg", "/portfolio/newborn-1-2.jpg"],
      description: "Studio newborn session with props",
      date: "2025-08-10",
      featured: false,
    },
  ];

  const categories = [
    { id: "all", label: "All", count: 8 },
    { id: "WEDDING", label: "Weddings", count: 2 },
    { id: "PORTRAIT", label: "Portraits", count: 1 },
    { id: "COMMERCIAL", label: "Commercial", count: 2 },
    { id: "EVENT", label: "Events", count: 1 },
    { id: "ENGAGEMENT", label: "Engagements", count: 1 },
    { id: "MATERNITY", label: "Maternity", count: 1 },
    { id: "NEWBORN", label: "Newborn", count: 1 },
  ];

  const filteredPortfolio = mockPortfolio.filter(item => {
    if (filter !== "all" && item.category !== filter) return false;
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Portfolio</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our latest work across weddings, portraits, commercial projects, and events.
          </p>
        </div>
      </section>

      {/* Filters & Gallery */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filter Bar */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="flex-1">
              <Input
                placeholder="Search portfolio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={filter === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(cat.id)}
                  className="whitespace-nowrap"
                >
                  {cat.label} <span className="ml-1 text-muted-foreground">({cat.count})</span>
                </Button>
              ))}
            </div>
          </div>

          {/* View Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <p className="text-sm text-muted-foreground">
              Showing {mockPortfolio.filter(item => filter === "all" || item.category === filter).length} of {mockPortfolio.length} projects
            </p>
            <div className="flex items-center gap-4">
              <Select value="newest" onValueChange={() => {}}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-1 border rounded-lg p-1" role="radiogroup">
                <Button
                  variant={viewMode === "masonry" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("masonry")}
                  aria-label="Masonry view"
                >
                  <Layout className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                >
                  <Layout className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className={cn(
            "space-y-4",
            viewMode === "masonry" && "masonry",
            viewMode === "grid" && "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
            viewMode === "list" && "space-y-4"
          )}>
            {mockPortfolio.map((item, index) => (
              <PortfolioCard
                key={item.id}
                item={item}
                viewMode={viewMode}
                onClick={() => openLightbox(item.galleryImages, 0)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70"
            onClick={() => setLightboxIndex(i => i > 0 ? i - 1 : lightboxImages.length - 1)}
            disabled={lightboxIndex === 0}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70"
            onClick={() => setLightboxIndex(i => i < lightboxImages.length - 1 ? i + 1 : 0)}
            disabled={lightboxIndex === lightboxImages.length - 1}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
          <div className="relative max-w-[90vw] max-h-[90vh]">
            <img
              src={lightboxImages[lightboxIndex]}
              alt=""
              className="max-w-[90vw] max-h-[90vh] object-contain"
            />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
            {lightboxIndex + 1} / {lightboxImages.length}
          </div>
        </div>
      )}
    </div>
  );
}

function PortfolioCard({ item, viewMode, onClick }: { item: any; viewMode: string; onClick: () => void }) {
  const categoryColors: Record<string, string> = {
    WEDDING: "bg-rose-100 text-rose-700",
    PORTRAIT: "bg-blue-100 text-blue-700",
    COMMERCIAL: "bg-purple-100 text-purple-700",
    EVENT: "bg-orange-100 text-orange-700",
    ENGAGEMENT: "bg-pink-100 text-pink-700",
    MATERNITY: "bg-emerald-100 text-emerald-700",
    NEWBORN: "bg-amber-100 text-amber-700",
  };

  if (viewMode === "list") {
    return (
      <div className="flex items-center gap-4 p-4 bg-card rounded-xl border hover:shadow-md transition-shadow cursor-pointer" onClick={onClick}>
        <div className="relative w-32 h-20 flex-shrink-0 overflow-hidden rounded-lg">
          <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover" />
          {item.featured && (
            <Badge className="absolute top-1 right-1 bg-amber-500 text-white">Featured</Badge>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="secondary" className={categoryColors[item.category] || "bg-gray-100 text-gray-700"}>
              {item.category}
            </Badge>
            {item.featured && <Badge variant="default" className="bg-amber-500 text-white">Featured</Badge>}
          </div>
          <h3 className="font-semibold text-lg truncate">{item.title}</h3>
          <p className="text-sm text-muted-foreground truncate">{item.description}</p>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {format(new Date(item.date), "MMM d, yyyy")}</span>
            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {item.photographerName}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); /* view */ }}>
          <Eye className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <article className="group relative break-inside-avoid overflow-hidden rounded-xl cursor-pointer" onClick={onClick}>
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={item.coverImage}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-2 left-2 flex gap-1">
          <Badge variant="secondary" className={categoryColors[item.category] || "bg-gray-100 text-gray-700"}>
            {item.category}
          </Badge>
          {item.featured && (
            <Badge className="bg-amber-500 text-white">Featured</Badge>
          )}
        </div>
        <div className="absolute top-2 right-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-medium text-lg">{item.title}</h3>
        <p className="text-sm text-white/80">{item.photographerName} • {format(new Date(item.date), "MMM d, yyyy")}</p>
      </div>
    </article>
  );
}