"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  ChevronLeft, ChevronRight, X, Heart, Star, MessageCircle, 
  Download, Share2, Eye, EyeOff, Info, Flag
} from "lucide-react";
import { GalleryImageData } from "./ProofingGallery";

interface ImageLightboxProps {
  images: GalleryImageData[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
  onFavoriteToggle: (imageId: string) => void;
  onRatingChange: (imageId: string, rating: number) => void;
  onCommentSubmit: (imageId: string, content: string) => void;
  allowComments: boolean;
  allowFavorites: boolean;
  allowRating: boolean;
  watermarkEnabled: boolean;
  className?: string;
}

export function ImageLightbox({ 
  images, 
  currentIndex, 
  onClose, 
  onNavigate, 
  onFavoriteToggle, 
  onRatingChange, 
  onCommentSubmit, 
  allowComments, 
  allowFavorites, 
  allowRating, 
  watermarkEnabled,
  className 
}: ImageLightboxProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const currentImage = images[currentIndex];
  const stars = [1, 2, 3, 4, 5];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onNavigate(-1);
      else if (e.key === "ArrowRight") onNavigate(1);
      else if (e.key === " ") { e.preventDefault(); onNavigate(1); }
      else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        if (allowFavorites) onFavoriteToggle(currentImage.id);
      }
      else if (["1", "2", "3", "4", "5"].includes(e.key)) {
        e.preventDefault();
        if (allowRating) onRatingChange(currentImage.id, parseInt(e.key));
      }
      else if (e.key === "i" || e.key === "I") setShowInfo(!showInfo);
      else if (e.key === "c" || e.key === "C") setShowComments(!showComments);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, currentImage, allowFavorites, allowRating, onClose, onNavigate, onFavoriteToggle, onRatingChange]);

  // Touch/swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    setDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!dragging) return;
    const dx = e.touches[0].clientX - dragStart.x;
    const dy = e.touches[0].clientY - dragStart.y;
    
    if (zoom > 1) {
      e.preventDefault();
      setPan(prev => ({ x: prev.x + dx, y: prev.y + dy }));
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    } else if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      // Swipe navigation
      if (dx > 0) onNavigate(-1);
      else onNavigate(1);
      setDragging(false);
    }
  };

  const handleTouchEnd = () => {
    setDragging(false);
  };

  const handleSubmitComment = async () => {
    if (!commentText.trim() || submittingComment) return;
    setSubmittingComment(true);
    try {
      await onCommentSubmit(currentImage.id, commentText);
      setCommentText("");
      setShowComments(false);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      setZoom(prev => Math.max(0.5, Math.min(3, prev * delta)));
    }
  };

  return (
    <div 
      className={cn("fixed inset-0 z-50 flex items-center justify-center bg-black/95", className)}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${currentIndex + 1} of ${images.length}`}
    >
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Navigation Arrows */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70"
        onClick={(e) => { e.stopPropagation(); onNavigate(-1); }}
        disabled={currentIndex === 0}
        aria-label="Previous image"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-black/50 text-white hover:bg-black/70"
        onClick={(e) => { e.stopPropagation(); onNavigate(1); }}
        disabled={currentIndex === images.length - 1}
        aria-label="Next image"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Main Image */}
      <div 
        className="relative flex-1 flex items-center justify-center p-4"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        style={{ touchAction: zoom > 1 ? "none" : "auto" }}
      >
        <div 
          className="relative max-w-full max-h-[85vh]"
          style={{ transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`, transformOrigin: "center center" }}
        >
          <img
            src={watermarkEnabled ? currentImage.url + "?watermark=1" : currentImage.url}
            alt={currentImage.filename}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={() => { if (zoom === 1) setShowInfo(!showInfo); }}
          />
          
          {/* Zoom indicator */}
          {zoom !== 1 && (
            <div className="absolute top-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
              {Math.round(zoom * 100)}%
            </div>
          )}
        </div>
      </div>

      {/* Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
        {currentIndex + 1} / {images.length}
      </div>

      {/* Top Bar */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
          onClick={(e) => { e.stopPropagation(); setShowInfo(!showInfo); }}
          aria-label="Image info"
        >
          <Info className="h-5 w-5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
          onClick={(e) => { e.stopPropagation(); setShowComments(!showComments); }}
          aria-label="Comments"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
          onClick={(e) => { e.stopPropagation(); /* share */ }}
          aria-label="Share"
        >
          <Share2 className="h-5 w-5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
          onClick={(e) => { e.stopPropagation(); /* download */ }}
          aria-label="Download"
        >
          <Download className="h-5 w-5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Bottom Toolbar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {allowFavorites && (
          <Button
            type="button"
            variant={currentImage.isFavorite ? "default" : "ghost"}
            size="icon"
            className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
            onClick={(e) => { e.stopPropagation(); onFavoriteToggle(currentImage.id); }}
            aria-label={currentImage.isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={cn("h-5 w-5", currentImage.isFavorite ? "fill-red-500 text-red-500" : "")} />
          </Button>
        )}

        {allowRating && (
          <div className="flex items-center gap-1 bg-black/50 rounded-full px-2 py-1">
            {stars.map((star) => (
              <Button
                key={star}
                type="button"
                variant={star <= currentImage.rating ? "default" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={(e) => { e.stopPropagation(); onRatingChange(currentImage.id, star); }}
              >
                <Star className={cn("h-4 w-4", star <= currentImage.rating ? "fill-yellow-400 text-yellow-400" : "")} />
              </Button>
            ))}
          </div>
        )}

        {allowComments && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
            onClick={(e) => { e.stopPropagation(); setShowComments(!showComments); }}
            aria-label="Comments"
          >
            <MessageCircle className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Info Panel */}
      {showInfo && (
        <div className="absolute right-4 top-16 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-xl border p-4 animate-slide-in-from-right">
          <h3 className="font-semibold mb-3">Image Details</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Filename</dt>
              <dd className="font-medium truncate">{currentImage.filename}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Dimensions</dt>
              <dd>{currentImage.width} × {currentImage.height}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">File Size</dt>
              <dd>{(currentImage.filesize / 1024 / 1024).toFixed(1)} MB</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Format</dt>
              <dd>{currentImage.format.toUpperCase()}</dd>
            </div>
            {currentImage.metadata && (
              <>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Camera</dt>
                  <dd>{currentImage.metadata.camera || "Unknown"}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Lens</dt>
                  <dd>{currentImage.metadata.lens || "Unknown"}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Settings</dt>
                  <dd>{currentImage.metadata.settings || "Unknown"}</dd>
                </div>
              </>
            )}
          </dl>
        </div>
      )}

      {/* Comments Panel */}
      {showComments && (
        <div className="absolute left-4 top-16 bottom-16 w-96 bg-white dark:bg-gray-900 rounded-xl shadow-xl border flex flex-col animate-slide-in-from-left">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="font-semibold">Comments</h3>
            <Button variant="ghost" size="icon" onClick={() => setShowComments(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <ScrollArea className="flex-1 p-4 space-y-4">
            {/* Existing comments would go here */}
            <div className="text-center text-muted-foreground py-8">
              No comments yet. Be the first to comment!
            </div>
          </ScrollArea>

          <Separator />
          
          <div className="p-4 space-y-2">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
              className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary resize-none"
            />
            <Button 
              className="w-full" 
              onClick={handleSubmitComment}
              disabled={!commentText.trim() || submittingComment}
            >
              {submittingComment ? "Posting..." : "Post Comment"}
            </Button>
          </div>
        </div>
      )}

      {/* Thumbnail Strip */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-black/80 flex items-center justify-center px-4">
        <ScrollArea className="w-full" type="hover">
          <div className="flex gap-2 h-full items-center pb-2">
            {images.map((img, idx) => (
              <Button
                key={img.id}
                type="button"
                variant={idx === currentIndex ? "default" : "ghost"}
                size="icon"
                className="h-16 w-16 rounded-lg overflow-hidden p-0 flex-shrink-0"
                onClick={() => onNavigate(idx > currentIndex ? 1 : -1)}
              >
                <img 
                  src={img.thumbnailUrl || img.url} 
                  alt="" 
                  className="w-full h-full object-cover" 
                />
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}