"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, Camera, MapPin, Star, Calendar, CheckCircle } from "lucide-react";
import { Photographer } from "@prisma/client";

interface PhotographerPickerProps {
  photographers: (Photographer & { user: { name: string | null; email: string | null; avatar: string | null } })[];
  selectedPhotographerId?: string;
  onSelect: (photographerId: string) => void;
  anyAvailableLabel?: string;
  onAnyAvailable: () => void;
  disabled?: boolean;
  className?: string;
}

export function PhotographerPicker({ 
  photographers, 
  selectedPhotographerId, 
  onSelect, 
  anyAvailableLabel = "Any Available Photographer",
  onAnyAvailable,
  disabled,
  className 
}: PhotographerPickerProps) {
  const anyAvailableSelected = !selectedPhotographerId && photographers.length > 0;

  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h3 className="text-lg font-semibold">Choose Your Photographer</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Select a specific photographer or let us assign the best available match
        </p>
      </div>

      {/* Any Available Option */}
      <Button
        type="button"
        variant={anyAvailableSelected ? "default" : "outline"}
        className={cn(
          "w-full justify-start gap-4 p-4 text-left transition-all",
          anyAvailableSelected && "ring-2 ring-primary ring-offset-2"
        )}
        onClick={onAnyAvailable}
        disabled={disabled}
      >
        <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
          <Camera className="h-7 w-7 text-primary" />
        </div>
        <div className="flex-1 text-left">
          <p className="font-medium">{anyAvailableLabel}</p>
          <p className="text-sm text-muted-foreground">
            We'll assign the best available photographer for your date and session type
          </p>
        </div>
        {anyAvailableSelected && (
          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
        )}
      </Button>

      {/* Specific Photographers */}
      {photographers.length > 0 && (
        <>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Or choose a specific photographer
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="radiogroup">
            {photographers.map((photographer) => {
              const isSelected = selectedPhotographerId === photographer.id;
              const specialties = photographer.specialties || [];
              const experience = photographer.experienceYears || 0;
              
              return (
                <Button
                  key={photographer.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  variant={isSelected ? "default" : "outline"}
                  className={cn(
                    "h-auto p-4 text-left flex-col items-start gap-3 transition-all",
                    isSelected && "ring-2 ring-primary ring-offset-2"
                  )}
                  onClick={() => !disabled && onSelect(photographer.id)}
                  disabled={disabled}
                >
                  <div className="flex items-start gap-3 w-full">
                    <Avatar className="h-14 w-14">
                      <AvatarImage src={photographer.user?.avatar || undefined} alt={photographer.user?.name || ""} />
                      <AvatarFallback>
                        {photographer.user?.name?.charAt(0).toUpperCase() || "P"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{photographer.user?.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{photographer.baseLocation}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 w-full">
                    {specialties.slice(0, 3).map((specialty) => (
                      <span key={specialty} className="px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded-full">
                        {specialty.charAt(0) + specialty.slice(1).toLowerCase()}
                      </span>
                    ))}
                    {specialties.length > 3 && (
                      <span className="px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded-full">
                        +{specialties.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 text-sm text-muted-foreground w-full">
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {experience}+ yrs
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      Available
                    </span>
                  </div>
                  
                  {isSelected && (
                    <CheckCircle className="h-5 w-5 text-primary absolute top-3 right-3" />
                  )}
                </Button>
              );
            })}
          </div>
        </>
      )}

      {photographers.length === 0 && (
        <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-xl">
          <Camera className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No photographers available for this session type</p>
          <p className="text-sm mt-1">Please select "Any Available" or contact us for options</p>
        </div>
      )}
    </div>
  );
}

// Compact version for mobile/stepper
export function CompactPhotographerPicker({ 
  photographers, 
  selectedPhotographerId, 
  onSelect, 
  onAnyAvailable,
  disabled,
  className 
}: Omit<PhotographerPickerProps, "anyAvailableLabel">) {
  return (
    <div className={cn("space-y-3", className)}>
      <Button
        type="button"
        variant={!selectedPhotographerId ? "default" : "outline"}
        className={cn("w-full justify-start gap-3", !selectedPhotographerId && "bg-primary/5 border-primary")}
        onClick={onAnyAvailable}
        disabled={disabled}
      >
        <Camera className="h-5 w-5" />
        <span className="font-medium">Any Available Photographer</span>
        {!selectedPhotographerId && <Check className="h-4 w-4 ml-auto" />}
      </Button>
      
      <div className="space-y-2" role="radiogroup">
        {photographers.map((photographer) => {
          const isSelected = selectedPhotographerId === photographer.id;
          
          return (
            <Button
              key={photographer.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              variant={isSelected ? "default" : "outline"}
              className={cn("w-full justify-start gap-3 p-3", isSelected && "bg-primary/5 border-primary")}
              onClick={() => !disabled && onSelect(photographer.id)}
              disabled={disabled}
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src={photographer.user?.avatar || undefined} />
                <AvatarFallback>
                  {photographer.user?.name?.charAt(0).toUpperCase() || "P"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left">
                <p className="font-medium">{photographer.user?.name}</p>
                <p className="text-xs text-muted-foreground">{photographer.baseLocation} • {photographer.experienceYears} yrs</p>
              </div>
              {isSelected && <Check className="h-4 w-4" />}
            </Button>
          );
        })}
      </div>
    </div>
  );
}