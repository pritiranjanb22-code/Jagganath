"use client";

import { cn } from "@/lib/utils";
import { Heart, Star, MessageCircle, Eye } from "lucide-react";

interface GalleryStatsProps {
  total: number;
  favorites: number;
  rated: number;
  comments: number;
  views?: number;
  downloads?: number;
  className?: string;
}

export function GalleryStats({ 
  total, 
  favorites, 
  rated, 
  comments, 
  views, 
  downloads,
  className 
}: GalleryStatsProps) {
  const stats = [
    { label: "Total", value: total, icon: Eye, color: "text-blue-500" },
    { label: "Favorites", value: favorites, icon: Heart, color: "text-red-500" },
    { label: "5-Star", value: rated, icon: Star, color: "text-yellow-500" },
    { label: "Comments", value: comments, icon: MessageCircle, color: "text-green-500" },
  ];

  if (views !== undefined) {
    stats.push({ label: "Views", value: views, icon: Eye, color: "text-purple-500" });
  }
  if (downloads !== undefined) {
    stats.push({ label: "Downloads", value: downloads, icon: Eye, color: "text-orange-500" });
  }

  return (
    <div className={cn("flex flex-wrap gap-4 p-4 bg-card rounded-xl border", className)}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-center gap-2">
          <div className={cn("p-2 rounded-lg", `${stat.color}/10`)}>
            <stat.icon className={cn("h-5 w-5", stat.color)} />
          </div>
          <div>
            <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}