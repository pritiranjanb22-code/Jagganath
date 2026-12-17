"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SESSION_TYPES, SessionType } from "@/lib/constants";
import { Camera, Users, Building, Calendar, Heart, Baby, Briefcase, Home, ShoppingBag, Image, Sparkles } from "lucide-react";

const SESSION_ICONS: Record<SessionType, React.ComponentType<{ className?: string }>> = {
  WEDDING: Heart,
  PORTRAIT: Users,
  COMMERCIAL: Briefcase,
  EVENT: Calendar,
  ENGAGEMENT: Sparkles,
  FAMILY: Users,
  MATERNITY: Baby,
  NEWBORN: Baby,
  HEADSHOT: Image,
  REAL_ESTATE: Home,
  PRODUCT: ShoppingBag,
  OTHER: Camera,
};

interface SessionTypeCardProps {
  type: SessionType;
  selected: boolean;
  onSelect: (type: SessionType) => void;
  disabled?: boolean;
}

function SessionTypeCard({ type, selected, onSelect, disabled }: SessionTypeCardProps) {
  const config = SESSION_TYPES[type];
  const Icon = SESSION_ICONS[type];
  
  return (
    <Button
      type="button"
      variant={selected ? "default" : "outline"}
      className={cn(
        "relative flex flex-col items-start p-6 h-full transition-all",
        selected && "ring-2 ring-primary ring-offset-2 border-primary",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      onClick={() => !disabled && onSelect(type)}
      disabled={disabled}
    >
      <div className={cn(
        "mb-4 p-3 rounded-xl text-3xl",
        selected ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
      )}>
        <Icon className="h-8 w-8" />
      </div>
      
      <h3 className="font-semibold text-lg mb-1">{config.label}</h3>
      <p className="text-sm text-muted-foreground mb-2">
        {config.defaultDuration / 60}h {config.defaultDuration % 60 > 0 ? `${config.defaultDuration % 60}min` : ""} typical
      </p>
      <p className="text-sm font-medium text-primary">{config.defaultPrice}</p>
      
      {selected && (
        <div className="absolute top-3 right-3">
          <svg className="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </Button>
  );
}

export interface SessionTypeSelectorProps {
  selectedType?: SessionType;
  onSelect: (type: SessionType) => void;
  disabledTypes?: SessionType[];
  className?: string;
}

export function SessionTypeSelector({ 
  selectedType, 
  onSelect, 
  disabledTypes = [],
  className 
}: SessionTypeSelectorProps) {
  const sessionTypes = Object.keys(SESSION_TYPES) as SessionType[];
  
  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h2 className="text-2xl font-semibold">What type of session?</h2>
        <p className="text-muted-foreground mt-1">Choose the session type that best fits your needs</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="radiogroup" aria-label="Session types">
        {sessionTypes.map((type) => (
          <SessionTypeCard
            key={type}
            type={type}
            selected={selectedType === type}
            onSelect={onSelect}
            disabled={disabledTypes.includes(type)}
          />
        ))}
      </div>
      
      {/* Custom option */}
      <Button
        type="button"
        variant="ghost"
        className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
        onClick={() => onSelect("OTHER" as SessionType)}
      >
        <Camera className="h-4 w-4" />
        <span>Custom session - Tell us what you need</span>
      </Button>
    </div>
  );
}