"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Filter, Grid, Layout, List, ChevronDown, 
  Check, Download, Plus, X, Share2
} from "lucide-react";

interface GalleryToolbarProps {
  viewMode: "masonry" | "grid" | "list";
  onViewModeChange: (mode: "masonry" | "grid" | "list") => void;
  sortBy: "custom" | "date" | "name" | "rating";
  onSortChange: (mode: "custom" | "date" | "name" | "rating") => void;
  filter: "all" | "favorites" | "rated" | "unrated" | "selected";
  onFilterChange: (filter: "all" | "favorites" | "rated" | "unrated" | "selected") => void;
  selectionMode: boolean;
  onSelectionModeChange: (mode: boolean) => void;
  selectedCount: number;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onAddToAlbum: () => void;
  onDownloadSelected: () => void;
  disabled?: boolean;
  className?: string;
}

export function GalleryToolbar({ 
  viewMode, 
  onViewModeChange, 
  sortBy, 
  onSortChange, 
  filter, 
  onFilterChange, 
  selectionMode, 
  onSelectionModeChange, 
  selectedCount, 
  onSelectAll, 
  onClearSelection, 
  onAddToAlbum, 
  onDownloadSelected, 
  disabled,
  className 
}: GalleryToolbarProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row gap-4 p-4 bg-card rounded-xl border sticky top-4 z-10", className)}>
      {/* Filter */}
      <div className="flex-1 sm:w-48">
        <Select value={filter} onValueChange={onFilterChange} disabled={disabled}>
          <SelectTrigger>
            <SelectValue placeholder="Filter" />
            <Filter className="h-4 w-4 ml-2" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Images</SelectItem>
            <SelectItem value="favorites">❤️ Favorites</SelectItem>
            <SelectItem value="rated">★★★★★ Rated 5 Stars</SelectItem>
            <SelectItem value="unrated">Unrated</SelectItem>
            <SelectItem value="selected">Selected ({selectedCount})</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Sort */}
      <div className="sm:w-40">
        <Select value={sortBy} onValueChange={onSortChange} disabled={disabled}>
          <SelectTrigger>
            <SelectValue placeholder="Sort" />
            <ChevronDown className="h-4 w-4 ml-2" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="custom">Custom Order</SelectItem>
            <SelectItem value="date">Date (Newest)</SelectItem>
            <SelectItem value="name">Name (A-Z)</SelectItem>
            <SelectItem value="rating">Rating (High-Low)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* View Mode */}
      <div className="flex items-center gap-1 bg-muted rounded-lg p-1" role="radiogroup">
        {[
          { mode: "masonry" as const, icon: Layout, label: "Masonry" },
          { mode: "grid" as const, icon: Grid, label: "Grid" },
          { mode: "list" as const, icon: List, label: "List" },
        ].map(({ mode, icon: Icon, label }) => (
          <Button
            key={mode}
            type="button"
            role="radio"
            aria-checked={viewMode === mode}
            variant={viewMode === mode ? "default" : "outline"}
            size="icon"
            className="h-9 w-9"
            onClick={() => onViewModeChange(mode)}
            disabled={disabled}
            aria-label={label}
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>

      {/* Selection Mode Actions */}
      {selectionMode && selectedCount > 0 && (
        <div className="flex items-center gap-2 border-l border-border pl-4 ml-2">
          <span className="text-sm text-muted-foreground">{selectedCount} selected</span>
          <Button variant="outline" size="sm" onClick={onAddToAlbum} disabled={disabled}>
            <Plus className="h-4 w-4 mr-1" />
            Add to Album
          </Button>
          <Button variant="outline" size="sm" onClick={onDownloadSelected} disabled={disabled}>
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
          <Button variant="ghost" size="sm" onClick={onClearSelection} disabled={disabled}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      )}

      {!selectionMode && (
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onSelectionModeChange(true)}
          disabled={disabled}
          className="ml-auto"
        >
          <Check className="h-4 w-4 mr-1" />
          Select
        </Button>
      )}
    </div>
  );
}