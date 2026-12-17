"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  GalleryToolbar 
} from "./GalleryToolbar";
import { GalleryImage } from "./GalleryImage";
import { ImageLightbox } from "./ImageLightbox";
import { GalleryStats } from "./GalleryStats";
import { EmptyState } from "@/components/ui/empty-state";
import { 
  Heart, Star, MessageCircle, Check, Download, Share2, 
  Grid, Layout, Filter, X, ChevronLeft, ChevronRight,
  Eye, EyeOff, Loader2
} from "lucide-react";

export interface GalleryImageData {
  id: string;
  url: string;
  thumbnailUrl: string;
  originalUrl?: string;
  filename: string;
  width: number;
  height: number;
  metadata?: Record<string, any>;
  sortOrder: number;
  isFavorite: boolean;
  rating: number;
  commentCount: number;
  isHidden: boolean;
  filesize: number;
  format: string;
}

interface GalleryData {
  id: string;
  name: string;
  slug: string;
  description?: string;
  watermarkEnabled: boolean;
  downloadEnabled: boolean;
  downloadOriginal: boolean;
  expiresAt?: string;
  allowComments: boolean;
  allowFavorites: boolean;
  allowRating: boolean;
  sortOrder: string;
  coverImage?: string;
  images: GalleryImageData[];
}

interface ProofingGalleryProps {
  gallery: GalleryData;
  onFavoriteToggle: (imageId: string) => Promise<void>;
  onRatingChange: (imageId: string, rating: number) => Promise<void>;
  onCommentSubmit: (imageId: string, content: string) => Promise<void>;
  onShare: (permissions: string[]) => Promise<void>;
  onDownload: (imageIds: string[], options: DownloadOptions) => Promise<void>;
  onSelectForAlbum: (imageIds: string[]) => void;
  selectedImages?: string[];
  selectionMode?: boolean;
  className?: string;
}

interface DownloadOptions {
  size: "web" | "original" | "both";
  format: "jpeg" | "png" | "heic";
  watermark: boolean;
  asZip: boolean;
}

export function ProofingGallery({ 
  gallery, 
  onFavoriteToggle,
  onRatingChange,
  onCommentSubmit,
  onShare,
  onDownload,
  onSelectForAlbum,
  selectedImages = [],
  selectionMode = false,
  className 
}: ProofingGalleryProps) {
  const [viewMode, setViewMode] = useState<"masonry" | "grid" | "list">("masonry");
  const [sortBy, setSortBy] = useState<"custom" | "date" | "name" | "rating">(gallery.sortOrder as any);
  const [filter, setFilter] = useState<"all" | "favorites" | "rated" | "unrated" | "selected">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());
  const [toolbarVisible, setToolbarVisible] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter images based on current filter
  const filteredImages = gallery.images.filter((image) => {
    if (filter === "favorites") return image.isFavorite;
    if (filter === "rated") return image.rating > 0;
    if (filter === "unrated") return image.rating === 0 && !image.isFavorite;
    if (filter === "selected") return selectedImages.includes(image.id);
    return true;
  });

  // Sort images
  const sortedImages = [...filteredImages].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return b.sortOrder - a.sortOrder;
      case "name":
        return a.filename.localeCompare(b.filename);
      case "rating":
        return b.rating - a.rating;
      case "custom":
      default:
        return a.sortOrder - b.sortOrder;
    }
  });

  // Intersection Observer for lazy loading
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute("data-src");
              observerRef.current?.unobserve(img);
            }
          }
        });
      },
      { rootMargin: "100px", threshold: 0.01 }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
  };

  const handleKeyboardNav = (e: KeyboardEvent) => {
    if (lightboxIndex === null) return;
    
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        setLightboxIndex((i) => (i !== null && i < sortedImages.length - 1 ? i + 1 : 0));
        break;
      case "ArrowLeft":
        e.preventDefault();
        setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : sortedImages.length - 1));
        break;
      case "Escape":
        e.preventDefault();
        setLightboxIndex(null);
        break;
      case "f":
      case "F":
        e.preventDefault();
        onFavoriteToggle(sortedImages[lightboxIndex].id);
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
        e.preventDefault();
        onRatingChange(sortedImages[lightboxIndex].id, parseInt(e.key));
        break;
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyboardNav);
    return () => window.removeEventListener("keydown", handleKeyboardNav);
  }, [lightboxIndex]);

  const isSelected = (imageId: string) => selectedImages.includes(imageId);

  return (
    <div className={cn("h-full flex flex-col", className)} ref={containerRef}>
      {/* Gallery Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 bg-card rounded-xl border">
        <div>
          <h1 className="text-2xl font-bold">{gallery.name}</h1>
          {gallery.description && (
            <p className="text-muted-foreground text-sm mt-1">{gallery.description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => onShare(["view", "download"])}>
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          {gallery.downloadEnabled && (
            <Button variant="outline" size="sm" onClick={() => onDownload(
              gallery.images.map(i => i.id),
              { size: "web", format: "jpeg", watermark: gallery.watermarkEnabled, asZip: true }
            )}>
              <Download className="h-4 w-4 mr-2" />
              Download All
            </Button>
          )}
        </div>
      </div>

      {/* Stats Bar */}
      <GalleryStats 
        total={gallery.images.length}
        favorites={gallery.images.filter(i => i.isFavorite).length}
        rated={gallery.images.filter(i => i.rating > 0).length}
        comments={gallery.images.reduce((sum, i) => sum + i.commentCount, 0)}
      />

      {/* Toolbar */}
      <GalleryToolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sortBy={sortBy}
        onSortChange={setSortBy}
        filter={filter}
        onFilterChange={setFilter}
        selectionMode={selectionMode}
        onSelectionModeChange={(mode) => {}}
        selectedCount={selectedImages.length}
        onSelectAll={() => onSelectForAlbum(sortedImages.map(i => i.id))}
        onClearSelection={() => onSelectForAlbum([])}
        onAddToAlbum={() => onSelectForAlbum(selectedImages)}
        onDownloadSelected={() => onDownload(
          selectedImages,
          { size: "web", format: "jpeg", watermark: gallery.watermarkEnabled, asZip: true }
        )}
        disabled={!gallery.downloadEnabled}
      />

      {/* Gallery Grid */}
      <div className="flex-1 overflow-hidden">
        {sortedImages.length === 0 ? (
          <EmptyState
            icon={<Filter className="h-8 w-8" />}
            title="No images match your filter"
            description="Try adjusting your filter or sort options"
            action={<Button onClick={() => setFilter("all")}>Show All</Button>}
          />
        ) : (
          <ScrollArea className="h-full -m-2 p-2">
            <div
              className={cn(
                "space-y-4",
                viewMode === "masonry" && "masonry",
                viewMode === "grid" && "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
                viewMode === "list" && "space-y-2"
              )}
              role="list"
              aria-label="Gallery images"
            >
              {sortedImages.map((image, index) => (
                <GalleryImage
                  key={image.id}
                  image={image}
                  index={index}
                  isSelected={isSelected(image.id)}
                  onClick={() => handleImageClick(index)}
                  onFavoriteToggle={() => onFavoriteToggle(image.id)}
                  onRatingChange={(rating) => onRatingChange(image.id, rating)}
                  onCommentSubmit={(content) => onCommentSubmit(image.id, content)}
                  onSelectToggle={() => onSelectForAlbum(
                    isSelected(image.id) 
                      ? selectedImages.filter(id => id !== image.id)
                      : [...selectedImages, image.id]
                  )}
                  showSelection={selectionMode}
                  showFavorite={gallery.allowFavorites}
                  showRating={gallery.allowRating}
                  showComments={gallery.allowComments}
                  watermarkEnabled={gallery.watermarkEnabled}
                  loading={loadingImages.has(image.id)}
                  onLoadStart={() => setLoadingImages(prev => new Set(prev).add(image.id))}
                  onLoadEnd={() => setLoadingImages(prev => { const n = new Set(prev); n.delete(image.id); return n; })}
                />
              ))}
            </div>
          </ScrollArea>
        )}

        {/* Lightbox */}
        {lightboxIndex !== null && (
          <ImageLightbox
            images={sortedImages}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={(dir) => setLightboxIndex(i => i !== null ? Math.max(0, Math.min(sortedImages.length - 1, i + dir)) : null)}
            onFavoriteToggle={(id) => onFavoriteToggle(id)}
            onRatingChange={(id, rating) => onRatingChange(id, rating)}
            onCommentSubmit={(id, content) => onCommentSubmit(id, content)}
            allowComments={gallery.allowComments}
            allowFavorites={gallery.allowFavorites}
            allowRating={gallery.allowRating}
            watermarkEnabled={gallery.watermarkEnabled}
          />
        )}
      </div>
    </div>
  );
}