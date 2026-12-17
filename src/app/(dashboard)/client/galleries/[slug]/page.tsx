"use client";

import { GalleryToolbar } from "@/components/portal/GalleryToolbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Image, Download, Share2, Star, Heart, 
  ChevronLeft, ChevronRight, 
  ArrowLeft, ArrowRight, Eye
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function ClientGalleryDetailPage() {
  const params = useParams();
  const gallerySlug = params.slug as string;

  // Mock gallery data - in real app this would come from database
  const mockGallery = {
    id: gallerySlug,
    title: "Sarah & James Wedding",
    slug: gallerySlug,
    eventDate: "2026-06-15",
    photographerName: "Sarah Johnson",
    status: "ACTIVE",
    expiresAt: "2026-09-15",
    description: "Full wedding day coverage from preparation to reception",
    stats: {
      totalImages: 847,
      favorites: 52,
      downloads: 23,
      views: 156,
      shares: 8,
    },
    images: [
      { id: "1", url: "/portfolio/wedding-1.jpg", thumbnail: "/portfolio/wedding-1.jpg?w=400", title: "Getting Ready", isFavorite: true, rating: 5, selected: false },
      { id: "2", url: "/portfolio/wedding-2.jpg", thumbnail: "/portfolio/wedding-2.jpg?w=400", title: "First Look", isFavorite: true, rating: 5, selected: false },
      { id: "3", url: "/portfolio/wedding-3.jpg", thumbnail: "/portfolio/wedding-3.jpg?w=400", title: "Ceremony", isFavorite: false, rating: 4, selected: false },
      { id: "4", url: "/portfolio/wedding-4.jpg", thumbnail: "/portfolio/wedding-4.jpg?w=400", title: "Reception", isFavorite: false, rating: 3, selected: false },
      { id: "5", url: "/portfolio/portrait-1.jpg", thumbnail: "/portfolio/portrait-1.jpg?w=400", title: "Portraits", isFavorite: false, rating: 4, selected: true },
      { id: "6", url: "/portfolio/commercial-1.jpg", thumbnail: "/portfolio/commercial-1.jpg?w=400", title: "Details", isFavorite: false, rating: 5, selected: false },
      { id: "7", url: "/portfolio/event-1.jpg", thumbnail: "/portfolio/event-1.jpg?w=400", title: "First Dance", isFavorite: true, rating: 5, selected: false },
      { id: "8", url: "/portfolio/wedding-1.jpg", thumbnail: "/portfolio/wedding-1.jpg?w=400", title: "Cake Cutting", isFavorite: false, rating: 4, selected: false },
      { id: "9", url: "/portfolio/wedding-2.jpg", thumbnail: "/portfolio/wedding-2.jpg?w=400", title: "Sunset Portraits", isFavorite: true, rating: 5, selected: true },
      { id: "10", url: "/portfolio/wedding-3.jpg", thumbnail: "/portfolio/wedding-3.jpg?w=400", title: "Grand Exit", isFavorite: false, rating: 4, selected: false },
    ] as const,
  };

  const [viewMode, setViewMode] = useState<"grid" | "masonry" | "list">("masonry");
  const [filter, setFilter] = useState<"all" | "favorites" | "rated" | "unrated" | "selected">("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = mockGallery.images.filter((img) => {
    if (filter === "favorites") return img.isFavorite;
    if (filter === "rated") return img.rating >= 4; // Mock logic for rated
    if (filter === "unrated") return !img.rating; // Mock logic for unrated
    if (filter === "selected") return img.selected; // Mock logic for selected
    return true;
  });

  const handleImageClick = (imageId: string) => {
    setSelectedImage(imageId);
  };

  const mockUser = {
    name: "Emily Rodriguez",
    email: "emily@client.com",
    avatar: "/avatars/emily.jpg",
  };

  const mockStats = {
    upcomingSessions: 2,
    activeGalleries: 3,
    pendingOrders: 1,
    averageRating: 4.8,
  };

  const mockUpcomingSessions = [
    {
      id: "1",
      bookingNumber: "BK-7X9K2M",
      eventDate: "2026-06-15",
      startTime: "10:00",
      endTime: "18:00",
      location: "The Grand Ballroom",
      sessionType: "WEDDING",
      packageName: "Premium Wedding",
      photographerName: "Sarah Johnson",
      status: "CONFIRMED",
      balanceDue: 4725,
    },
    {
      id: "2",
      bookingNumber: "BK-3P8Q1R",
      eventDate: "2026-07-20",
      startTime: "14:00",
      endTime: "16:00",
      location: "Studio Downtown",
      sessionType: "PORTRAIT",
      packageName: "Family Portraits",
      photographerName: "Mike Chen",
      status: "PENDING",
      balanceDue: 300,
    },
  ];

  const mockActiveGalleries = [
    {
      id: "1",
      name: "Sarah & James Wedding",
      slug: "sarah-james-wedding",
      coverImage: "/portfolio/wedding-1.jpg",
      expiresAt: "2026-09-15",
      imageCount: 847,
      favoriteCount: 52,
      status: "ACTIVE",
      downloadEnabled: true,
    },
    {
      id: "2",
      name: "Family Portraits",
      slug: "family-portraits",
      coverImage: "/portfolio/portrait-1.jpg",
      expiresAt: "2026-08-20",
      imageCount: 156,
      favoriteCount: 23,
      status: "ACTIVE",
      downloadEnabled: true,
    },
  ];

  const mockRecentOrders = [
    {
      id: "1",
      orderNumber: "ORD-2026-001234",
      status: "PROCESSING",
      totalAmount: 989.65,
      createdAt: "2026-01-15",
      items: [
        { name: "Premium Wedding Album", quantity: 1 },
        { name: "Parent Albums (Set of 2)", quantity: 2 },
      ],
    },
  ];

  const mockRecentActivity = [
    {
      id: "1",
      type: "gallery_ready" as const,
      title: "Gallery Ready",
      description: "Your wedding gallery is ready for review",
      timestamp: "2026-01-15T10:30:00Z",
      link: "/client/galleries/sarah-james-wedding",
    },
    {
      id: "2",
      type: "session_reminder" as const,
      title: "Upcoming Session",
      description: "Your portrait session is in 3 days",
      timestamp: "2026-01-20T09:00:00Z",
      link: "/client/sessions/2",
    },
  ];

  const mockNotifications = 3;

  return (
    <div className="min-h-screen bg-background">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/client/galleries" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5"></path>
              <path d="M12 19l-7-7 7-7"></path>
            </svg>
            Back to Galleries
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href={`/client/galleries/${gallerySlug}/download-all`}>
                <Download className="h-4 w-4 mr-2" />
                Download All (ZIP)
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/client/galleries/${gallerySlug}/share`}>
                <Share2 className="h-4 w-4 mr-2" />
                Share Gallery
              </Link>
            </Button>
          </div>
        </div>

        {/* Gallery Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={cn(
                    mockGallery.status === "ACTIVE" && "bg-green-100 text-green-700",
                    mockGallery.status === "EXPIRED" && "bg-red-100 text-red-700",
                    mockGallery.status === "DRAFT" && "bg-yellow-100 text-yellow-700",
                    "bg-gray-100 text-gray-700"
                  )}>
                    {mockGallery.status}
                  </Badge>
                  <Badge variant="outline">
                    Expires {format(new Date(mockGallery.expiresAt), "MMM d, yyyy")}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold">{mockGallery.title}</h1>
                <p className="text-muted-foreground mt-1">{mockGallery.description}</p>
                <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Image className="h-4 w-4" />
                    {mockGallery.stats.totalImages} images
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {mockGallery.stats.favorites} favorites
                  </span>
                  <span className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    {mockGallery.stats.downloads} downloads
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {mockGallery.stats.views} views
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button asChild>
                  <Link href={`/client/galleries/${gallerySlug}/proofing`}>
                    <Eye className="h-4 w-4 mr-2" />
                    Proofing Mode
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={`/client/galleries/${gallerySlug}/settings`}>
                    Settings
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Gallery Toolbar */}
        <GalleryToolbar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy="custom"
          onSortChange={() => {}}
          filter={filter}
          onFilterChange={setFilter}
          selectionMode={false}
          onSelectionModeChange={() => {}}
          selectedCount={0}
          onSelectAll={() => {}}
          onClearSelection={() => {}}
          onAddToAlbum={() => {}}
          onDownloadSelected={() => {}}
        />

        {/* Gallery Grid */}
        <div className={cn(
          "gap-4",
          viewMode === "grid" && "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
          viewMode === "masonry" && "masonry masonry-cols-2 md:masonry-cols-3 lg:masonry-cols-4 xl:masonry-cols-5",
          viewMode === "list" && "space-y-2"
        )}>
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={cn(
                "relative group break-inside-avoid overflow-hidden rounded-xl animate-in",
                viewMode === "list" && "flex items-center gap-4 p-2",
                viewMode !== "list" && ""
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {viewMode === "list" ? (
                <div className="flex items-center gap-4 w-full">
                  <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                    <img
                      src={image.thumbnail}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                    {image.isFavorite && (
                      <div className="absolute top-2 right-2">
                        <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{image.title}</p>
                    <p className="text-sm text-muted-foreground">Image {index + 1} of {mockGallery.images.length}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleImageClick(image.id)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => {}}>
                      {image.isFavorite ? (
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      ) : (
                        <Heart className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="aspect-square relative overflow-hidden" onClick={() => handleImageClick(image.id)}>
                  <img
                    src={image.thumbnail}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{image.title}</p>
                        <p className="text-sm text-white/80">Click to view full size</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); handleImageClick(image.id); }}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); }}>
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="bg-white/10 hover:bg-white/20 text-white" onClick={(e) => { e.stopPropagation(); }}>
                          {image.isFavorite ? (
                            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                          ) : (
                            <Heart className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                  {image.isFavorite && (
                    <div className="absolute top-2 right-2">
                      <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Image className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No images found</p>
            {filter !== "all" && (
              <Button variant="outline" className="mt-4" onClick={() => setFilter("all")}>
                Show All Images
              </Button>
            )}
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90" onClick={() => setSelectedImage(null)}>
            <div className="relative max-w-5xl max-h-[90vh] w-full">
              <button
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
                onClick={() => setSelectedImage(null)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18"></path>
                  <path d="m6 6 12 12"></path>
                </svg>
              </button>
              <img
                src={mockGallery.images.find(img => img.id === selectedImage)?.url || mockGallery.images[0].url}
                alt={mockGallery.images.find(img => img.id === selectedImage)?.title || ""}
                className="max-w-full max-h-[90vh] object-contain"
              />
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
                onClick={() => {
                  const currentIndex = mockGallery.images.findIndex(img => img.id === selectedImage);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : mockGallery.images.length - 1;
                  setSelectedImage(mockGallery.images[prevIndex].id);
                }}
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
                onClick={() => {
                  const currentIndex = mockGallery.images.findIndex(img => img.id === selectedImage);
                  const nextIndex = currentIndex < mockGallery.images.length - 1 ? currentIndex + 1 : 0;
                  setSelectedImage(mockGallery.images[nextIndex].id);
                }}
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}