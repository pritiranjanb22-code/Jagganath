"use client";

import { cn, format } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Clock, Check } from "lucide-react";

interface TimeSlot {
  start: string;
  end: string;
  available: boolean;
  photographerId?: string;
}

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedSlot?: string;
  onSelect: (slot: TimeSlot) => void;
  durationMinutes: number;
  className?: string;
}

export function TimeSlotPicker({ 
  slots, 
  selectedSlot, 
  onSelect, 
  durationMinutes,
  className 
}: TimeSlotPickerProps) {
  const groupedSlots = slots.reduce((acc, slot) => {
    const hour = parseInt(slot.start.split(":")[0]);
    const period = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";
    if (!acc[period]) acc[period] = [];
    acc[period].push(slot);
    return acc;
  }, {} as Record<string, TimeSlot[]>);

  return (
    <div className={cn("space-y-6", className)}>
      {Object.entries(groupedSlots).map(([period, periodSlots]) => (
        <div key={period} className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {period} ({periodSlots.filter(s => s.available).length} available)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" role="radiogroup" aria-label={`${period} time slots`}>
            {periodSlots.map((slot) => (
              <Button
                key={`${slot.start}-${slot.end}`}
                type="button"
                variant={selectedSlot === slot.start ? "default" : "outline"}
                className={cn(
                  "h-12 font-medium relative",
                  !slot.available && "opacity-40 cursor-not-allowed",
                  slot.photographerId && "border-l-4 border-primary"
                )}
                onClick={() => slot.available && onSelect(slot)}
                disabled={!slot.available}
                aria-pressed={selectedSlot === slot.start}
                aria-disabled={!slot.available}
                aria-label={`${format(new Date(`2000-01-01T${slot.start}`), "h:mm a")} - ${format(new Date(`2000-01-01T${slot.end}`), "h:mm a")}${!slot.available ? " (Booked)" : ""}`}
              >
                <div className="flex flex-col items-center gap-1">
                  <span className="text-sm">
                    {format(new Date(`2000-01-01T${slot.start}`), "h:mm a")}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    - {format(new Date(`2000-01-01T${slot.end}`), "h:mm a")}
                  </span>
                </div>
                {selectedSlot === slot.start && (
                  <Check className="absolute top-1 right-1 h-4 w-4 text-current" />
                )}
                {!slot.available && (
                  <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                    <span className="text-xs text-white/80">Booked</span>
                  </div>
                )}
              </Button>
            ))}
          </div>
        </div>
      ))}
      
      {slots.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Clock className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No time slots available</p>
        </div>
      )}
    </div>
  );
}