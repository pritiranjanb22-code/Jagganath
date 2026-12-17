"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  ChevronLeft, ChevronRight, Plus, Search, Filter, 
  Calendar as CalendarIcon, MoreHorizontal, Edit, Trash2,
  CalendarCheck, CalendarX, Clock, MapPin, User, DollarSign, X
} from "lucide-react";
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameDay, isSameMonth, isBefore, isAfter } from "date-fns";

interface Booking {
  id: string;
  bookingNumber: string;
  eventDate: string;
  startTime: string;
  endTime: string;
  sessionType: string;
  packageName: string;
  clientName: string;
  photographerName: string;
  status: string;
  balanceDue: number;
  location: string;
  venueName?: string;
}

interface BookingsCalendarProps {
  bookings: Booking[];
  photographers: Array<{ id: string; name: string }>;
  onBookingClick: (booking: Booking) => void;
  onCreateBooking: () => void;
  className?: string;
}

const SESSION_TYPE_COLORS: Record<string, string> = {
  WEDDING: "bg-rose-100 text-rose-700",
  PORTRAIT: "bg-blue-100 text-blue-700",
  COMMERCIAL: "bg-purple-100 text-purple-700",
  EVENT: "bg-orange-100 text-orange-700",
  ENGAGEMENT: "bg-pink-100 text-pink-700",
  FAMILY: "bg-green-100 text-green-700",
  MATERNITY: "bg-emerald-100 text-emerald-700",
  NEWBORN: "bg-amber-100 text-amber-700",
  HEADSHOT: "bg-indigo-100 text-indigo-700",
  REAL_ESTATE: "bg-teal-100 text-teal-700",
  PRODUCT: "bg-cyan-100 text-cyan-700",
  OTHER: "bg-gray-100 text-gray-700",
};

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  DEPOSIT_PAID: "bg-blue-100 text-blue-700",
  FULLY_PAID: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
  REFUNDED: "bg-gray-100 text-gray-700",
  RESCHEDULED: "bg-purple-100 text-purple-700",
};

export function BookingsCalendar({ 
  bookings, 
  photographers, 
  onBookingClick, 
  onCreateBooking,
  className 
}: BookingsCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [view, setView] = useState<"month" | "week" | "day">("month");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filters, setFilters] = useState({
    photographerId: "",
    status: "",
    sessionType: "",
    search: "",
  });
  const [popoverOpen, setPopoverOpen] = useState(false);

  // Filter bookings
  const filteredBookings = bookings.filter((booking) => {
    if (filters.photographerId && booking.photographerName !== filters.photographerId) return false;
    if (filters.status && booking.status !== filters.status) return false;
    if (filters.sessionType && booking.sessionType !== filters.sessionType) return false;
    if (filters.search) {
      const search = filters.search.toLowerCase();
      return (
        booking.clientName.toLowerCase().includes(search) ||
        booking.bookingNumber.toLowerCase().includes(search) ||
        booking.location.toLowerCase().includes(search)
      );
    }
    return true;
  });

  // Get bookings for a specific date
  const getBookingsForDate = useCallback((date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return filteredBookings.filter(b => b.eventDate === dateStr);
  }, [filteredBookings]);

  // Generate calendar weeks
  const getWeeks = (date: Date) => {
    const start = startOfWeek(startOfMonth(date));
    const end = endOfWeek(endOfMonth(date));
    const weeks: Date[][] = [];
    let current = start;
    
    while (isBefore(current, end) || isSameDay(current, end)) {
      const week: Date[] = [];
      for (let i = 0; i < 7; i++) {
        week.push(current);
        current = addDays(current, 1);
      }
      weeks.push(week);
    }
    return weeks;
  };

  const weeks = getWeeks(currentMonth);
  const today = new Date();

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setPopoverOpen(true);
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Bookings Calendar</h2>
          <p className="text-muted-foreground">Manage all bookings and availability</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setView(v => v === "month" ? "week" : v === "week" ? "day" : "month")}>
            {view === "month" ? "Month" : view === "week" ? "Week" : "Day"}
          </Button>
          <Button onClick={onCreateBooking}>
            <Plus className="h-4 w-4 mr-2" />
            New Booking
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <Input
                placeholder="Search bookings..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="max-w-sm"
              />
            </div>
            <Select value={filters.photographerId} onValueChange={(v) => setFilters(prev => ({ ...prev, photographerId: v }))}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Photographers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Photographers</SelectItem>
                {photographers.map(p => (
                  <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filters.status} onValueChange={(v) => setFilters(prev => ({ ...prev, status: v }))}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Statuses</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                <SelectItem value="DEPOSIT_PAID">Deposit Paid</SelectItem>
                <SelectItem value="FULLY_PAID">Fully Paid</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
                <SelectItem value="RESCHEDULED">Rescheduled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.sessionType} onValueChange={(v) => setFilters(prev => ({ ...prev, sessionType: v }))}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Types</SelectItem>
                <SelectItem value="WEDDING">Wedding</SelectItem>
                <SelectItem value="PORTRAIT">Portrait</SelectItem>
                <SelectItem value="COMMERCIAL">Commercial</SelectItem>
                <SelectItem value="EVENT">Event</SelectItem>
                <SelectItem value="ENGAGEMENT">Engagement</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Calendar View */}
      {view === "month" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setCurrentMonth(d => new Date(d.getFullYear(), d.getMonth() - 1, 1))}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h3 className="text-xl font-semibold">{format(currentMonth, "MMMM yyyy")}</h3>
              <Button variant="ghost" size="icon" onClick={() => setCurrentMonth(d => new Date(d.getFullYear(), d.getMonth() + 1, 1))}>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setCurrentMonth(new Date())}>
                Today
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 border-b bg-muted/50">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center text-xs font-medium text-muted-foreground py-3">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7">
              {getWeeks(currentMonth).map((week, weekIndex) => 
                week.map((day, dayIndex) => {
                  const dayBookings = getBookingsForDate(day);
                  const isCurrentMonth = isSameMonth(day, currentMonth);
                  const isToday = day.toDateString() === today.toDateString();
                  const isSelected = selectedDate?.toDateString() === day.toDateString();

                  return (
                    <div
                      key={`${weekIndex}-${dayIndex}`}
                      className={cn(
                        "relative min-h-[120px] p-2 border-r border-b",
                        !isCurrentMonth && "bg-muted/30 text-muted-foreground",
                        isToday && "bg-primary/5 ring-2 ring-primary ring-inset",
                        isSelected && "ring-2 ring-primary"
                      )}
                      onClick={() => handleDateClick(day)}
                    >
                      <div className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium mx-auto mb-1",
                        isToday && "bg-primary text-primary-foreground"
                      )}>
                        {day.getDate()}
                      </div>
                      
                      <div className="space-y-1 overflow-hidden">
                        {dayBookings.slice(0, 3).map((booking) => (
                          <div
                            key={booking.id}
                            className={cn(
                              "text-xs px-1.5 py-0.5 rounded truncate cursor-pointer hover:shadow-sm",
                              SESSION_TYPE_COLORS[booking.sessionType] || "bg-gray-100 text-gray-700"
                            )}
                            onClick={(e) => { e.stopPropagation(); onBookingClick(booking); }}
                          >
                            {format(new Date(`2000-01-01T${booking.startTime}`), "h:mm a")} {booking.clientName}
                          </div>
                        ))}
                        {dayBookings.length > 3 && (
                          <div className="text-xs text-muted-foreground text-center">
                            +{dayBookings.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Day Popover */}
      {selectedDate && (
        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
          <PopoverTrigger asChild>
            <span className="hidden" />
          </PopoverTrigger>
          <PopoverContent className="w-96" align="start">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{format(selectedDate, "EEEE, MMMM d, yyyy")}</h3>
                <Button variant="ghost" size="icon" onClick={() => setPopoverOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {getBookingsForDate(selectedDate).map((booking) => (
                  <div 
                    key={booking.id}
                    className="p-3 bg-muted/50 rounded-lg border hover:bg-muted cursor-pointer"
                    onClick={() => onBookingClick(booking)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn("text-xs px-2 py-0.5 rounded", SESSION_TYPE_COLORS[booking.sessionType] || "bg-gray-100 text-gray-700")}>
                            {booking.sessionType}
                          </span>
                          <Badge variant="outline" className={STATUS_COLORS[booking.status]}>
                            {booking.status}
                          </Badge>
                        </div>
                        <p className="font-medium truncate">{booking.clientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {booking.startTime} - {booking.endTime} • {booking.venueName || booking.location}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {booking.packageName} • {booking.photographerName}
                        </p>
                        {booking.balanceDue > 0 && (
                          <p className="text-xs text-amber-600 mt-1">
                            Balance: ${booking.balanceDue.toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {getBookingsForDate(selectedDate).length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No bookings on this day</p>
                  <Button variant="outline" className="mt-2" onClick={() => onCreateBooking()}>
                    Create Booking
                  </Button>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}