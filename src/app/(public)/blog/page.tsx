"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from "@/components/ui/select";
import { 
  Search, Filter, Calendar, Clock, User, Tag, 
  ArrowRight, ChevronLeft, ChevronRight, BookOpen,
  Heart, Share2, Eye, Layout as LayoutIcon, List as ListIcon
} from "lucide-react";
import { format } from "@/lib/utils";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  authorName: string;
  authorAvatar: string;
  publishedAt: string;
  tags: string[];
  categories: string[];
  readTime: number;
  viewCount: number;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(mockPosts);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>(mockPosts);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const categories = [
    { id: "all", label: "All Posts", count: mockPosts.length },
    { id: "weddings", label: "Weddings", count: 3 },
    { id: "portraits", label: "Portraits", count: 2 },
    { id: "tips", label: "Photography Tips", count: 2 },
    { id: "business", label: "Business", count: 1 },
    { id: "gear", label: "Gear Reviews", count: 1 },
  ];

  const filtered = mockPosts.filter(post => {
    if (selectedCategory !== "all" && !post.categories.includes(selectedCategory)) return false;
    if (searchQuery && !post.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const paginatedPosts = filtered.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);
  const totalPages = Math.ceil(filtered.length / postsPerPage);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Photography tips, behind-the-scenes stories, client features, and industry insights.
          </p>
        </div>
      </section>

      {/* Filters & Posts */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Filter Bar */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="flex-1">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => { setSelectedCategory(cat.id); setCurrentPage(1); }}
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
              Showing {paginatedPosts.length} of {filtered.length} articles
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
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                >
                  <LayoutIcon className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  aria-label="List view"
                >
                  <ListIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Posts Grid */}
          <div className={cn(
            "space-y-6",
            viewMode === "grid" && "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
            viewMode === "list" && "space-y-4"
          )}>
            {paginatedPosts.map((post) => (
              <BlogCard key={post.id} post={post} viewMode={viewMode} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className="h-10 w-10"
                >
                  {page}
                </Button>
              ))}
              <Button variant="outline" size="sm" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Inspired</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Get photography tips, behind-the-scenes stories, and exclusive offers delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/api/newsletter" method="POST">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:ring-2 focus:ring-primary-foreground/50"
              required
            />
            <Button type="submit">Subscribe</Button>
          </form>
          <p className="text-xs text-primary-foreground/60 mt-4">
            No spam, unsubscribe anytime. <a href="/privacy" className="underline">Privacy Policy</a>
          </p>
        </div>
      </section>
    </div>
  );
}

function BlogCard({ post, viewMode }: { post: any; viewMode: "grid" | "list" }) {
  return (
    <article className="group h-full flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {post.categories.map((cat: string) => (
            <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 flex gap-2">
          <Button variant="default" size="icon" className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70">
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="default" size="icon" className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex-1 flex flex-col p-4 pt-6">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          {post.tags.slice(0, 3).map((tag: string) => (
            <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
          ))}
        </div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{post.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <img 
              src={post.authorAvatar} 
              alt={post.authorName} 
              className="h-8 w-8 rounded-full" 
            />
            <div>
              <p className="text-sm font-medium">{post.authorName}</p>
              <p className="text-xs text-muted-foreground">{format(new Date(post.publishedAt), "MMM d, yyyy")}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min read</span>
            <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {post.viewCount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

const mockPosts = [
  {
    id: "1",
    title: "How to Plan Your Wedding Day Timeline for Perfect Photos",
    slug: "wedding-day-timeline-perfect-photos",
    excerpt: "A comprehensive guide to structuring your wedding day timeline to ensure you get all the photos you've dreamed of without feeling rushed.",
    content: "Full article content...",
    coverImage: "/blog/wedding-timeline.jpg",
    author: "sarah-johnson",
    authorName: "Sarah Johnson",
    authorAvatar: "/avatars/sarah.jpg",
    publishedAt: "2026-01-10",
    tags: ["wedding", "planning", "timeline", "tips"],
    categories: ["weddings", "tips"],
    readTime: 8,
    viewCount: 2450,
  },
  {
    id: "2",
    title: "5 Posing Tips for Natural-Looking Family Portraits",
    slug: "posing-tips-natural-family-portraits",
    excerpt: "Learn how to guide families into natural, relaxed poses that capture genuine connections and personalities.",
    content: "Full article content...",
    coverImage: "/blog/posing-tips.jpg",
    author: "sarah-johnson",
    authorName: "Sarah Johnson",
    authorAvatar: "/avatars/sarah.jpg",
    publishedAt: "2026-01-05",
    tags: ["portrait", "family", "posing", "tips"],
    categories: ["portraits", "tips"],
    readTime: 6,
    viewCount: 1890,
  },
  {
    id: "3",
    title: "Behind the Scenes: TechStart Corporate Headshots",
    slug: "behind-scenes-techstart-headshots",
    excerpt: "A behind-the-scenes look at our recent corporate headshot session for TechStart's leadership team of 50+ executives.",
    content: "Full article content...",
    coverImage: "/blog/techstart-headshots.jpg",
    author: "mike-chen",
    authorName: "Mike Chen",
    authorAvatar: "/avatars/mike.jpg",
    publishedAt: "2026-01-02",
    tags: ["commercial", "headshots", "behind-the-scenes", "corporate"],
    categories: ["business", "portraits"],
    readTime: 5,
    viewCount: 1240,
  },
  {
    id: "4",
    title: "Choosing the Right Lighting for Product Photography",
    slug: "choosing-lighting-product-photography",
    excerpt: "A comprehensive guide to lighting setups for different types of products, from jewelry to electronics.",
    content: "Full article content...",
    coverImage: "/blog/product-lighting.jpg",
    author: "mike-chen",
    authorName: "Mike Chen",
    authorAvatar: "/avatars/mike.jpg",
    publishedAt: "2025-12-28",
    tags: ["commercial", "lighting", "product", "technical"],
    categories: ["tips", "gear"],
    readTime: 10,
    viewCount: 2100,
  },
  {
    id: "5",
    title: "Wedding Day Emergency Kit: What Every Photographer Should Pack",
    slug: "wedding-emergency-kit-photographer",
    excerpt: "Essential items every wedding photographer should have in their kit to handle any situation on the big day.",
    content: "Full article content...",
    coverImage: "/blog/emergency-kit.jpg",
    author: "sarah-johnson",
    authorName: "Sarah Johnson",
    authorAvatar: "/avatars/sarah.jpg",
    publishedAt: "2025-12-20",
    tags: ["wedding", "gear", "preparation", "tips"],
    categories: ["weddings", "gear"],
    readTime: 7,
    viewCount: 3200,
  },
  {
    id: "6",
    title: "How to Build a Sustainable Photography Business in 2026",
    slug: "sustainable-photography-business-2026",
    excerpt: "Strategies for building a profitable, sustainable photography business in today's competitive market.",
    content: "Full article content...",
    coverImage: "/blog/business-2026.jpg",
    author: "emma-davis",
    authorName: "Emma Davis",
    authorAvatar: "/avatars/emma.jpg",
    publishedAt: "2025-12-15",
    tags: ["business", "marketing", "pricing", "sustainability"],
    categories: ["business", "tips"],
    readTime: 12,
    viewCount: 1560,
  },
];

const Layout = ({ children }: { children: React.ReactNode }) => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

const List = ({ children }: { children: React.ReactNode }) => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);