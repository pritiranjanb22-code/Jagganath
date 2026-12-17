"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import { 
  ShoppingBag, Image, BookOpen, Zap, Award, Download, 
  Search, Filter, Grid, Layout, ChevronLeft, ChevronRight,
  Heart, Tag, DollarSign, Star, Truck, Package
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  type: string;
  basePrice: number;
  costPrice?: number;
  compareAtPrice?: number;
  coverImage?: string;
  tags: string[];
  collections: string[];
  isDigital: boolean;
  isFeatured: boolean;
  variants?: Array<{
    id: string;
    name: string;
    price: number;
    optionValues: Record<string, string>;
  }>;
}

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "newest">("featured");
  const [filters, setFilters] = useState({
    category: "",
    priceRange: [0, 500] as [number, number],
    collections: [] as string[],
    tags: [] as string[],
    format: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const mockProducts: Product[] = [
    {
      id: "1",
      name: "Wedding Preset Pack",
      slug: "wedding-preset-pack",
      description: "15 Lightroom presets designed for wedding photography. Includes color and B&W variations.",
      shortDescription: "15 Lightroom presets for weddings",
      type: "PRESET_PACK",
      basePrice: 49,
      compareAtPrice: 79,
      coverImage: "/shop/preset-wedding.jpg",
      tags: ["lightroom", "presets", "wedding", "editing"],
      collections: ["presets", "wedding"],
      isDigital: true,
      isFeatured: true,
    },
    {
      id: "2",
      name: "Fine Art Print - 8x10",
      slug: "fine-art-print-8x10",
      description: "Museum-quality fine art print on Hahnemühle Photo Rag paper. Signed and numbered.",
      shortDescription: "8x10 Fine Art Print • Signed",
      type: "PHYSICAL_PRINT",
      basePrice: 85,
      costPrice: 25,
      coverImage: "/shop/print-8x10.jpg",
      tags: ["prints", "fine-art", "signed"],
      collections: ["prints", "fine-art"],
      isDigital: false,
      isFeatured: true,
      variants: [
        { id: "v1", name: "Matte", price: 85, optionValues: { finish: "Matte", size: "8x10" } },
        { id: "v2", name: "Glossy", price: 95, optionValues: { finish: "Glossy", size: "8x10" } },
      ],
    },
    {
      id: "3",
      name: "Commercial Photography Masterclass",
      slug: "commercial-masterclass",
      description: "8-hour video course covering lighting, composition, client management, and post-processing for commercial photography.",
      shortDescription: "8-hour video course • Lifetime access",
      type: "COURSE",
      basePrice: 299,
      compareAtPrice: 399,
      coverImage: "/shop/course-commercial.jpg",
      tags: ["course", "education", "commercial", "lighting"],
      collections: ["courses", "education"],
      isDigital: true,
      isFeatured: true,
    },
    {
      id: "4",
      name: "Monthly Session Retainer",
      slug: "monthly-retainer",
      description: "Monthly photography session (1 hour) + 20 edited images. Perfect for content creators and personal branding.",
      shortDescription: "Monthly 1hr session • 20 images • Priority booking",
      type: "SUBSCRIPTION",
      basePrice: 299,
      coverImage: "/shop/subscription-monthly.jpg",
      tags: ["subscription", "retainer", "monthly", "content"],
      collections: ["subscriptions"],
      isDigital: true,
      isFeatured: false,
    },
    {
      id: "5",
      name: "Wedding Album - Premium",
      slug: "wedding-album-premium",
      description: "Handcrafted wedding album with 30 spreads, leather cover, and lay-flat pages.",
      shortDescription: "30 spreads • Leather cover • Lay-flat",
      type: "ALBUM",
      basePrice: 800,
      costPrice: 250,
      coverImage: "/shop/album-premium.jpg",
      tags: ["album", "wedding", "premium"],
      collections: ["albums", "wedding"],
      isDigital: false,
      isFeatured: true,
    },
    {
      id: "6",
      name: "Gift Card - $100",
      slug: "gift-card-100",
      description: "Digital gift card for any photography service or product.",
      shortDescription: "Digital delivery • Never expires",
      type: "GIFT_CARD",
      basePrice: 100,
      coverImage: "/shop/gift-card.jpg",
      tags: ["gift-card", "digital"],
      collections: ["gift-cards"],
      isDigital: true,
      isFeatured: false,
    },
  ];

  const categories = [
    { id: "all", label: "All", icon: ShoppingBag },
    { id: "digital", label: "Digital", icon: Download },
    { id: "physical", label: "Physical", icon: Package },
    { id: "courses", label: "Courses", icon: Award },
    { id: "subscriptions", label: "Subscriptions", icon: Zap },
  ];

  const collections = [
    { id: "presets", label: "Presets" },
    { id: "wedding", label: "Wedding" },
    { id: "prints", label: "Prints" },
    { id: "courses", label: "Courses" },
    { id: "albums", label: "Albums" },
    { id: "subscriptions", label: "Subscriptions" },
    { id: "gift-cards", label: "Gift Cards" },
  ];

  const filteredProducts = mockProducts.filter(product => {
    if (filters.category && filters.category !== "all") {
      if (filters.category === "digital" && !product.isDigital) return false;
      if (filters.category === "physical" && product.isDigital) return false;
      if (filters.category === "courses" && product.type !== "COURSE") return false;
      if (filters.category === "subscriptions" && product.type !== "SUBSCRIPTION") return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc": return a.basePrice - b.basePrice;
      case "price-desc": return b.basePrice - a.basePrice;
      case "newest": return 0; // Would use createdAt
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Shop</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Presets, prints, albums, courses, and gift cards — crafted for photographers and clients alike.
          </p>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="block mb-2">Category</Label>
                    <Select value={filters.category} onValueChange={(v) => setFilters(prev => ({ ...prev, category: v }))}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Products</SelectItem>
                        <SelectItem value="digital">Digital Products</SelectItem>
                        <SelectItem value="physical">Physical Products</SelectItem>
                        <SelectItem value="courses">Courses</SelectItem>
                        <SelectItem value="subscriptions">Subscriptions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div>
                    <Label className="block mb-2">Collections</Label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {collections.map((collection) => (
                        <label key={collection.id} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={filters.collections.includes(collection.id)}
                            onChange={(e) => setFilters(prev => ({
                              ...prev,
                              collections: e.target.checked
                                ? [...prev.collections, collection.id]
                                : prev.collections.filter(c => c !== collection.id)
                            }))}
                            className="rounded border-input"
                          />
                          <span className="text-sm">{collection.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="block mb-2">Price Range</Label>
                    <div className="flex items-center gap-2">
                      <Input type="number" placeholder="Min" className="w-20" />
                      <span>-</span>
                      <Input type="number" placeholder="Max" className="w-20" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button variant="outline" className="w-full" onClick={() => setFilters({ category: "", priceRange: [0, 500], collections: [], tags: [], format: "" })}>
                Clear All Filters
              </Button>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {filteredProducts.length} products found
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Select value={sortBy} onValueChange={(v: string) => setSortBy(v as "featured" | "price-asc" | "price-desc" | "newest")}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="price-asc">Price: Low to High</SelectItem>
                      <SelectItem value="price-desc">Price: High to Low</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-1 border rounded-lg p-1" role="radiogroup">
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

              {viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProducts.map((product) => (
                    <ProductCardList key={product.id} product={product} />
                  ))}
                </div>
              )}

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="text-xl font-medium mb-2">No products found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const discount = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.basePrice) / product.compareAtPrice) * 100) : 0;

  return (
    <Card className="h-full flex flex-col transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.coverImage || "/placeholder-product.jpg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        {product.compareAtPrice && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white">
            -{Math.round(((product.compareAtPrice! - product.basePrice) / product.compareAtPrice!) * 100)}%
          </Badge>
        )}
        {product.isFeatured && (
          <Badge className="absolute top-2 right-2 bg-amber-500 text-white">
            <Star className="h-3 w-3 mr-1" />
            Featured
          </Badge>
        )}
        {product.isDigital && (
          <Badge className="absolute bottom-2 left-2 bg-primary text-primary-foreground">
            <Download className="h-3 w-3 mr-1" />
            Digital
          </Badge>
        )}
      </div>
      <CardContent className="flex-1 flex flex-col p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">{product.type.replace("_", " ")}</Badge>
          {product.collections.map(c => (
            <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
          ))}
        </div>
        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.shortDescription || product.description?.slice(0, 100)}</p>
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xl font-bold">${product.basePrice.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="ml-2 text-sm text-muted-foreground line-through">${product.compareAtPrice.toFixed(2)}</span>
            )}
          </div>
          <Button size="sm">View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductCardList({ product }: { product: Product }) {
  return (
    <Card className="flex flex-row">
      <div className="relative w-48 h-48 flex-shrink-0 overflow-hidden">
        <img src={product.coverImage || "/placeholder-product.jpg"} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <CardContent className="flex-1 flex flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs">{product.type.replace("_", " ")}</Badge>
            {product.collections.map(c => (
              <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
            ))}
          </div>
          <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.shortDescription || product.description?.slice(0, 100)}</p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold">${product.basePrice.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="ml-2 text-sm text-muted-foreground line-through">${product.compareAtPrice.toFixed(2)}</span>
            )}
          </div>
          <Button size="sm">View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
}