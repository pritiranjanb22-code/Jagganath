"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Heart, Star, MessageCircle, Check, CheckCircle, 
  Eye, EyeOff, Download, MoreHorizontal, ChevronDown
} from "lucide-react";
import { GalleryImageData } from "./ProofingGallery";

interface GalleryImageProps {
  image: GalleryImageData;
  index: number;
  isSelected: boolean;
  onClick: () => void;
  onFavoriteToggle: () => void;
  onRatingChange: (rating: number) => void;
  onCommentSubmit: (content: string) => void;
  onSelectToggle: () => void;
  showSelection: boolean;
  showFavorite: boolean;
  showRating: boolean;
  showComments: boolean;
  watermarkEnabled: boolean;
  loading: boolean;
  onLoadStart: () => void;
  onLoadEnd: () => void;
  className?: string;
}

export function GalleryImage({ 
  image, 
  index,
  isSelected,
  onClick,
  onFavoriteToggle,
  onRatingChange,
  onCommentSubmit,
  onSelectToggle,
  showSelection,
  showFavorite,
  showRating,
  showComments,
  watermarkEnabled,
  loading,
  onLoadStart,
  onLoadEnd,
  className 
}: GalleryImageProps) {
  const [hovered, setHovered] = useState(false);
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleImageLoad = () => {
    onLoadEnd();
  };

  const handleImageError = () => {
    onLoadEnd();
    if (imgRef.current) {
      imgRef.current.src = "/placeholder-image.jpg";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (commentText.trim() && !submittingComment) {
        handleSubmitComment();
      }
    }
  };

  const handleSubmitComment = async () => {
    if (!commentText.trim() || submittingComment) return;
    setSubmittingComment(true);
    try {
      await onCommentSubmit(commentText);
      setCommentText("");
      setShowCommentInput(false);
    } finally {
      setSubmittingComment(false);
    }
  };

  const stars = [1, 2, 3, 4, 5];

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all group",
        isSelected && "ring-2 ring-primary ring-offset-2",
        showSelection && "cursor-pointer",
        className
      )}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
        <img
          ref={imgRef}
          src={image.thumbnailUrl || image.url}
          alt={image.filename}
          className={cn(
            "w-full h-full object-cover transition-transform duration-300",
            !hovered && "scale-100",
            hovered && "scale-105"
          )}
          onLoadStart={onLoadStart}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
        />
        
        {/* Watermark indicator */}
        {watermarkEnabled && (
          <div className="absolute bottom-2 right-2 text-xs px-2 py-1 bg-black/50 text-white rounded">
            Watermarked
          </div>
        )}

        {/* Selection checkbox */}
        {showSelection && (
          <div className="absolute top-2 left-2 z-10">
            <Button
              type="button"
              variant={isSelected ? "default" : "outline"}
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={(e) => { e.stopPropagation(); onSelectToggle(); }}
            >
              {isSelected ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                <Check className="h-4 w-4 opacity-0" />
              )}
            </Button>
          </div>
        )}

        {/* Favorite button */}
        {showFavorite && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={cn(
              "absolute top-2 right-2 z-10 transition-opacity",
              hovered || image.isFavorite ? "opacity-100" : "opacity-0"
            )}
            onClick={(e) => { e.stopPropagation(); onFavoriteToggle(); }}
            aria-label={image.isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart 
              className={cn(
                "h-5 w-5 transition-colors",
                image.isFavorite ? "fill-red-500 text-red-500" : "text-white/80"
              )} 
            />
          </Button>
        )}

        {/* Rating stars */}
        {showRating && image.rating > 0 && (
          <div className="absolute bottom-2 left-2 flex gap-0.5" aria-label={`Rating: ${image.rating} stars`}>
            {stars.map((star) => (
              <Star
                key={star}
                className={cn(
                  "h-4 w-4 text-yellow-400 fill-yellow-400 drop-shadow-sm",
                  star <= image.rating ? "" : "text-white/50 fill-none"
                )}
              />
            ))}
          </div>
        )}

        {/* Comment count */}
        {showComments && image.commentCount > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute bottom-2 right-2 z-10 text-white/80 hover:text-white"
            onClick={(e) => { e.stopPropagation(); setShowCommentInput(true); }}
            aria-label={`${image.commentCount} comments`}
          >
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center">
              {image.commentCount > 9 ? "9+" : image.commentCount}
            </span>
          </Button>
        )}
      </div>

      {/* Overlay Actions - visible on hover or mobile */}
      <div className={cn(
        "absolute inset-0 bg-black/50 flex items-center justify-center gap-2 opacity-0 transition-opacity",
        hovered || showSelection ? "opacity-100" : ""
      )}>
        <Button
          type="button"
          variant="default"
          size="icon"
          className="h-10 w-10"
          onClick={(e) => { e.stopPropagation(); onClick(); }}
          aria-label="View full size"
        >
          <Eye className="h-5 w-5" />
        </Button>
        {showFavorite && (
          <Button
            type="button"
            variant="default"
            size="icon"
            className="h-10 w-10"
            onClick={(e) => { e.stopPropagation(); onFavoriteToggle(); }}
            aria-label={image.isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={cn("h-5 w-5", image.isFavorite ? "fill-red-500 text-red-500" : "")} />
          </Button>
        )}
        {showRating && (
          <div className="flex gap-1 p-2">
            {stars.map((star) => (
              <Button
                key={star}
                type="button"
                variant={star <= image.rating ? "default" : "outline"}
                size="icon"
                className="h-10 w-10"
                onClick={(e) => { e.stopPropagation(); onRatingChange(star); }}
              >
                <Star className={cn("h-5 w-5", star <= image.rating ? "fill-yellow-400 text-yellow-400" : "")} />
              </Button>
            ))}
          </div>
        )}
        {showComments && (
          <Button
            type="button"
            variant="default"
            size="icon"
            className="h-10 w-10"
            onClick={(e) => { e.stopPropagation(); setShowCommentInput(true); }}
            aria-label="View comments"
          >
            <MessageCircle className="h-5 w-5" />
          </Button>
        )}
        <Button
          type="button"
          variant="default"
          size="icon"
          className="h-10 w-10"
          onClick={(e) => { e.stopPropagation(); /* download single */ }}
          aria-label="Download"
        >
          <Download className="h-5 w-5" />
        </Button>
      </div>

      {/* Comment Input */}
      {showCommentInput && showComments && (
        <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t p-3 animate-slide-in-from-bottom z-20">
          <div className="flex gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-primary"
              autoFocus
            />
            <Button 
              size="sm" 
              onClick={handleSubmitComment}
              disabled={!commentText.trim() || submittingComment}
            >
              {submittingComment ? "..." : "Post"}
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowCommentInput(false)}
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}