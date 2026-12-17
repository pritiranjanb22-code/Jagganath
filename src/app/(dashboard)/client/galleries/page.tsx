"use client";

import { useState } from "react";
import { ClientDashboard } from "@/components/portal/ClientDashboard";
import { ProofingGallery } from "@/components/portal/ProofingGallery";
import { GalleryToolbar } from "@/components/portal/GalleryToolbar";
import { GalleryStats } from "@/components/portal/GalleryStats";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Image, Download, Share2, Filter, Star, Heart, 
  MessageCircle, ChevronLeft, ChevronRight, Grid, Layout, List
} from "lucide-react";
import { format } from "@/lib/utils";

export default function ClientGalleriesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "masonry" | "list">("masonry");
  const [filter, setFilter] = useState<"all" | "active" | "expired">("all");
  const [selectedGallery, setSelectedGallery] = useState<string | null>(null);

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

  const mockGalleries = [
    {
      id: "1",
      name: "Smith-Johnson Wedding",
      slug: "smith-johnson-wedding",
      coverImage: "/galleries/wedding-cover.jpg",
      expiresAt: "2026-07-15",
      imageCount: 150,
      favoriteCount: 24,
      status: "Active",
      description: "Your complete wedding day gallery",
    },
    {
      id: "2",
      name: "Family Portraits - Rodriguez",
      slug: "rodriguez-family-portraits",
      coverImage: "/galleries/family-cover.jpg",
      expiresAt: "2026-08-01",
      imageCount: 75,
      favoriteCount: 12,
      status: "Active",
      description: "Family portrait session at Central Park",
    },
    {
      id: "3",
      name: "Corporate Headshots - TechStart",
      slug: "techstart-headshots",
      coverImage: "/galleries/corporate-cover.jpg",
      expiresAt: "2026-06-30",
      imageCount: 50,
      favoriteCount: 8,
      status: "Expiring Soon",
      description: "Corporate headshots for TechStart team",
    },
  ];

  const filteredGalleries = mockGalleries.filter(g => {
    if (filter === "active") return g.status === "Active";
    if (filter === "expired") return g.status !== "Active";
    return true;
  });

  const galleryImages = [
    { id: "1", url: "/gallery/img1.jpg", thumbnailUrl: "/gallery/thumb1.jpg", filename: "IMG_001.jpg", width: 4000, height: 6000, metadata: {}, sortOrder: 1, isFavorite: true, rating: 5, commentCount: 2, isHidden: false, filesize: 15000000, format: "jpg" },
    { id: "2", url: "/gallery/img2.jpg", thumbnailUrl: "/gallery/thumb2.jpg", filename: "IMG_002.jpg", width: 6000, height: 4000, metadata: {}, sortOrder: 2, isFavorite: false, rating: 4, commentCount: 1, isHidden: false, filesize: 20000000, format: "jpg" },
    { id: "3", url: "/gallery/img3.jpg", thumbnailUrl: "/gallery/thumb3.jpg", filename: "IMG_003.jpg", width: 4000, height: 6000, metadata: {}, sortOrder: 3, isFavorite: true, rating: 5, commentCount: 0, isHidden: false, filesize: 18000000, format: "jpg" },
    { id: "4", url: "/gallery/img4.jpg", thumbnailUrl: "/gallery/thumb4.jpg", filename: "IMG_004.jpg", width: 6000, height: 4000, metadata: {}, sortOrder: 4, isFavorite: false, rating: 3, commentCount: 1, isHidden: false, filesize: 22000000, format: "jpg" },
    { id: "5", url: "/gallery/img5.jpg", thumbnailUrl: "/gallery/thumb5.jpg", filename: "IMG_005.jpg", width: 4000, height: 6000, metadata: {}, sortOrder: 5, isFavorite: false, rating: 4, commentCount: 0, isHidden: false, filesize: 18000000, format: "jpg" },
    { id: "6", url: "/gallery/img6.jpg", thumbnailUrl: "/gallery/thumb6.jpg", filename: "IMG_006.jpg", width: 6000, height: 4000, metadata: {}, sortOrder: 6, isFavorite: false, rating: 2, commentCount: 0, isHidden: false, filesize: 22000000, format: "jpg" },
  ];

  if (selectedGallery) {
    const gallery = mockGalleries.find(g => g.id === selectedGallery);
    if (!gallery) return <div>Gallery not found</div>;

    return (
      <ProofingGallery
        gallery={{
          ...gallery,
          images: galleryImages.map(img => ({
            ...img,
            originalUrl: img.url,
            isHidden: false,
            filesize: img.filesize,
          })),
          watermarkEnabled: true,
          downloadEnabled: true,
          downloadOriginal: false,
          allowComments: true,
          allowFavorites: true,
          allowRating: true,
          sortOrder: "custom",
        }}
        onFavoriteToggle={async (id) => console.log("Favorite:", id)}
        onRatingChange={async (id, rating) => console.log("Rating:", id, rating)}
        onCommentSubmit={async (id, content) => console.log("Comment:", id, content)}
        onShare={async (permissions) => console.log("Share:", permissions)}
        onDownload={async (imageIds, options) => console.log("Download:", imageIds, options)}
        onSelectForAlbum={(ids) => console.log("Select for album:", ids)}
      />
    );
  }

  return (
    <ClientDashboard
      user={{
        name: "Emily Rodriguez",
        email: "emily@client.com",
        avatar: "/avatars/emily.jpg",
      }}
      stats={{
        upcomingSessions: 2,
        activeGalleries: 3,
        pendingOrders: 1,
        averageRating: 4.8,
      }}
      upcomingSessions={[]}
      activeGalleries={[]}
      recentOrders={[]}
      recentActivity={[]}
      notifications={3}
    />
  );
}