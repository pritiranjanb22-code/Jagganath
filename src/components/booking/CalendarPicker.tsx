"use client";

import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { cn, format } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, AlertCircle, CheckCircle } from "lucide-react";

interface TimeSlot {
  start: string;
  end: string;
  available: boolean;
}

interface CalendarPickerProps {
  photographerId?: string;
  durationMinutes: number;
  selectedDate?: Date;
  selectedTime?: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
  loading?: boolean;
  className?: string;
}

export function CalendarPicker({ 
  photographerId,
  durationMinutes,
  selectedDate,
  selectedTime,
  minDate = new Date(),
  maxDate,
  disabledDates = [],
  onDateSelect,
  onTimeSelect,
  loading,
  className 
}: CalendarPickerProps) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate || new Date());
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [fetchingSlots, setFetchingSlots] = useState(false);

  // Fetch available time slots when date changes
  useEffect(() => {
    if (!selectedDate || !photographerId) {
      setTimeSlots([]);
      return;
    }

    async function fetchAvailability() {
      if (!selectedDate) return;
      setFetchingSlots(true);
      try {
        const response = await fetch(`/api/bookings/availability?photographerId=${photographerId}&date=${format(selectedDate, "yyyy-MM-dd")}&duration=${durationMinutes}`);
        if (response.ok) {
          const data = await response.json();
          setTimeSlots(data.slots || []);
        }
      } catch (error) {
        console.error("Failed to fetch availability:", error);
        setTimeSlots([]);
      } finally {
        setFetchingSlots(false);
      }
    }

    fetchAvailability();
  }, [selectedDate, photographerId, durationMinutes]);

  // Generate calendar weeks
  const getCalendarWeeks = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDay = firstDay.getDay(); // 0 = Sunday
    const daysInMonth = lastDay.getDate();
    
    const weeks: (Date | null)[][] = [];
    let currentWeek: (Date | null)[] = [];
    
    // Add previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDay - 1; i >= 0; i--) {
      currentWeek.unshift(new Date(year, month - 1, prevMonthLastDay - i));
    }
    
    // Add current month days
    for (let day = 1; day <= daysInMonth; day++) {
      currentWeek.push(new Date(year, month, day));
      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }
    
    // Add next month days
    let nextMonthDay = 1;
    while (currentWeek.length < 7) {
      currentWeek.push(new Date(year, month + 1, nextMonthDay++));
    }
    weeks.push(currentWeek);
    
    return weeks;
  };

  const weeks = getCalendarWeeks(currentMonth);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isDateDisabled = (date: Date) => {
    if (date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    if (disabledDates.some(d => d.toDateString() === date.toDateString())) return true;
    // Check if photographer has any availability on this day
    return false; // Would check against availability data
  };

  const isDateSelected = (date: Date) => {
    return selectedDate?.toDateString() === date.toDateString();
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  const isOtherMonth = (date: Date) => {
    return date.getMonth() !== currentMonth.getMonth();
  };

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return;
    onDateSelect(date);
  };

  const prevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={prevMonth}
          disabled={currentMonth <= minDate}
          aria-label="Previous month"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex-1 text-center">
          <h3 className="text-lg font-semibold">{format(currentMonth, "MMMM yyyy")}</h3>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={nextMonth}
          disabled={maxDate && currentMonth >= new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)}
          aria-label="Next month"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Calendar Grid */}
      <div className="rounded-lg border bg-card p-4">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1">
          {weeks.map((week, weekIndex) => (
            week.map((day, dayIndex) => (
              <Button
                key={`${weekIndex}-${dayIndex}`}
                type="button"
                variant={isDateSelected(day!) ? "default" : "ghost"}
                size="icon"
                className={cn(
                  "h-10 w-10 text-sm rounded-lg transition-all",
                  isOtherMonth(day!) && "text-muted-foreground/50",
                  isToday(day!) && !isDateSelected(day!) && "ring-2 ring-primary ring-offset-2",
                  isDateDisabled(day!) && "opacity-30 cursor-not-allowed",
                  day?.getDay() === 0 || day?.getDay() === 6 ? "text-amber-600" : ""
                )}
                onClick={() => day && handleDateClick(day)}
                disabled={isDateDisabled(day!)}
                aria-selected={isDateSelected(day!)}
                aria-disabled={isDateDisabled(day!)}
                aria-label={day ? format(day, "EEEE, MMMM d, yyyy") : undefined}
              >
                {day?.getDate()}
              </Button>
            ))
          ))}
        </div>
      </div>

      {/* Selected Date Info */}
      {selectedDate && (
        <div className="bg-muted/50 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <CalendarIcon className="h-6 w-6 text-primary" />
            <div>
              <p className="font-medium">Selected Date</p>
              <p className="text-sm text-muted-foreground">{format(selectedDate, "EEEE, MMMM d, yyyy")}</p>
            </div>
          </div>
        </div>
      )}

      {/* Time Slots */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Available Times</h3>
          {fetchingSlots && <Clock className="h-5 w-5 animate-spin text-primary" />}
        </div>

        {timeSlots.length === 0 && !fetchingSlots && !selectedDate ? (
          <div className="text-center py-8 text-muted-foreground">
            <CalendarIcon className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>Select a date to see available time slots</p>
          </div>
        ) : timeSlots.length === 0 && !fetchingSlots ? (
          <div className="text-center py-8 text-muted-foreground">
            <AlertCircle className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No available slots for this date</p>
            <p className="text-sm mt-1">Try another date or contact us for availability</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3" role="radiogroup" aria-label="Time slots">
            {timeSlots.map((slot) => (
              <Button
                key={`${slot.start}-${slot.end}`}
                type="button"
                variant={selectedTime === slot.start ? "default" : "outline"}
                className={cn(
                  "h-12 font-medium",
                  !slot.available && "opacity-50 cursor-not-allowed"
                )}
                onClick={() => slot.available && onTimeSelect(slot.start)}
                disabled={!slot.available}
                aria-pressed={selectedTime === slot.start}
                aria-disabled={!slot.available}
              >
                {slot.available ? (
                  <>
                    {format(new Date(`2000-01-01T${slot.start}`), "h:mm a")} - {format(new Date(`2000-01-01T${slot.end}`), "h:mm a")}
                  </>
                ) : (
                  <>
                    {format(new Date(`2000-01-01T${slot.start}`), "h:mm a")} - {format(new Date(`2000-01-01T${slot.end}`), "h:mm a")}
                    <span className="ml-2 text-xs text-muted-foreground">Booked</span>
                  </>
                )}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Timezone Notice */}
      <p className="text-xs text-muted-foreground text-center">
        Times shown in your local timezone. Session duration: {durationMinutes / 60}h {durationMinutes % 60 > 0 ? `${durationMinutes % 60}min` : ""}
      </p>
    </div>
  );
}