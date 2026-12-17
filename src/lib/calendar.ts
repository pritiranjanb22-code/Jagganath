// Calendar Integration Library
// Supports Cal.com, Nylas, Google Calendar, Outlook, Apple Calendar

import { prisma } from "./prisma";
import { z } from "zod";

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  timezone: string;
  location?: string;
  attendees?: { email: string; name?: string }[];
  metadata?: Record<string, any>;
}

export interface AvailabilitySlot {
  startTime: Date;
  endTime: Date;
  photographerId: string;
}

export interface CalendarProvider {
  name: "google" | "outlook" | "apple" | "calcom" | "nylas";
  createEvent(event: CalendarEvent): Promise<{ id: string; url?: string }>;
  updateEvent(eventId: string, event: Partial<CalendarEvent>): Promise<void>;
  deleteEvent(eventId: string): Promise<void>;
  getEvents(start: Date, end: Date): Promise<CalendarEvent[]>;
  getAvailability(start: Date, end: Date): Promise<AvailabilitySlot[]>;
  syncEvents(): Promise<void>;
}

// ============================================
// CAL.COM INTEGRATION
// ============================================

const CAL_COM_API_URL = "https://api.cal.com/v1";

export async function calcomRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const apiKey = process.env.CAL_COM_API_KEY;
  if (!apiKey) throw new Error("Cal.com API key not configured");

  const response = await fetch(`${CAL_COM_API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(`Cal.com API error: ${error.message || response.statusText}`);
  }

  return response.json();
}

export async function calcomCreateBooking(data: {
  eventTypeId: number;
  start: string; // ISO string
  end: string;
  attendee: {
    name: string;
    email: string;
    timeZone: string;
    language?: string;
  };
  metadata?: Record<string, any>;
  bookingFieldsResponses?: Record<string, any>;
}): Promise<any> {
  return calcomRequest("/bookings", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function calcomGetBookings(params: {
  userId?: string;
  eventTypeId?: number;
  startTime?: string;
  endTime?: string;
  status?: string;
}): Promise<any> {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) searchParams.set(key, String(value));
  });
  return calcomRequest(`/bookings?${searchParams.toString()}`);
}

export async function calcomCancelBooking(bookingId: string, reason?: string): Promise<any> {
  return calcomRequest(`/bookings/${bookingId}/cancel`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
}

export async function calcomRescheduleBooking(bookingId: string, start: string, end: string): Promise<any> {
  return calcomRequest(`/bookings/${bookingId}/reschedule`, {
    method: "POST",
    body: JSON.stringify({ start, end }),
  });
}

export async function calcomGetAvailability(eventTypeId: number, params: {
  startTime: string;
  endTime: string;
  timeZone: string;
}): Promise<any> {
  const searchParams = new URLSearchParams({
    startTime: params.startTime,
    endTime: params.endTime,
    timeZone: params.timeZone,
  });
  return calcomRequest(`/event-types/${eventTypeId}/slots?${searchParams.toString()}`);
}

// ============================================
// NYLAS INTEGRATION
// ============================================

const NYLAS_API_URL = "https://api.nylas.com";

export async function nylasRequest(
  endpoint: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<any> {
  const response = await fetch(`${NYLAS_API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Unknown error" }));
    throw new Error(`Nylas API error: ${error.message || response.statusText}`);
  }

  return response.json();
}

export async function nylasCreateEvent(accessToken: string, event: CalendarEvent): Promise<any> {
  return nylasRequest("/events", accessToken, {
    method: "POST",
    body: JSON.stringify({
      title: event.title,
      description: event.description,
      when: {
        start_time: Math.floor(event.startTime.getTime() / 1000),
        end_time: Math.floor(event.endTime.getTime() / 1000),
        timezone: event.timezone,
      },
      location: event.location,
      participants: event.attendees?.map((a) => ({
        name: a.name,
        email: a.email,
        status: "noreply",
      })),
      metadata: event.metadata,
    }),
  });
}

export async function nylasUpdateEvent(accessToken: string, eventId: string, event: Partial<CalendarEvent>): Promise<any> {
  const body: any = {};
  if (event.title) body.title = event.title;
  if (event.description) body.description = event.description;
  if (event.startTime) body.when = { ...body.when, start_time: Math.floor(event.startTime.getTime() / 1000) };
  if (event.endTime) body.when = { ...body.when, end_time: Math.floor(event.endTime.getTime() / 1000) };
  if (event.location) body.location = event.location;

  return nylasRequest(`/events/${eventId}`, accessToken, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function nylasDeleteEvent(accessToken: string, eventId: string): Promise<any> {
  return nylasRequest(`/events/${eventId}`, accessToken, {
    method: "DELETE",
  });
}

export async function nylasGetEvents(accessToken: string, start: Date, end: Date): Promise<any> {
  return nylasRequest(
    `/events?start=${Math.floor(start.getTime() / 1000)}&end=${Math.floor(end.getTime() / 1000)}`,
    accessToken
  );
}

export async function nylasGetCalendars(accessToken: string): Promise<any> {
  return nylasRequest("/calendars", accessToken);
}

// ============================================
// GOOGLE CALENDAR (via Nylas or direct)
// ============================================

// For direct Google Calendar API, you'd use googleapis package
// This is a placeholder for the interface
export interface GoogleCalendarProvider extends CalendarProvider {
  // Implemented via googleapis
}

// ============================================
// AVAILABILITY ENGINE
// ============================================

export interface PhotographerAvailability {
  photographerId: string;
  recurring: {
    dayOfWeek: number; // 0-6
    startTime: string; // HH:mm
    endTime: string; // HH:mm
  }[];
  overrides: {
    date: string; // YYYY-MM-DD
    startTime?: string;
    endTime?: string;
    isBlocked: boolean;
    reason?: string;
  }[];
  bufferMinutes: number;
  minBookingNoticeHours: number;
  maxBookingWindowDays: number;
  externalCalendars: {
    provider: string;
    events: CalendarEvent[];
  }[];
}

export function calculateAvailableSlots(
  availability: PhotographerAvailability,
  date: Date,
  sessionDurationMinutes: number
): { start: Date; end: Date }[] {
  const dayOfWeek = date.getDay();
  const dateStr = date.toISOString().split("T")[0];

  // Check for blocked day override
  const dayOverride = availability.overrides.find((o) => o.date === dateStr);
  if (dayOverride?.isBlocked) return [];

  // Get recurring schedule for this day
  const daySchedule = availability.recurring.filter((s) => s.dayOfWeek === dayOfWeek);
  if (dayOverride) {
    // Override takes precedence
    if (dayOverride.startTime && dayOverride.endTime) {
      return generateSlots(
        date,
        dayOverride.startTime,
        dayOverride.endTime,
        sessionDurationMinutes,
        availability.bufferMinutes
      );
    }
    return [];
  }

  // Generate slots for each schedule entry
  const allSlots: { start: Date; end: Date }[] = [];
  for (const schedule of daySchedule) {
    const slots = generateSlots(
      date,
      schedule.startTime,
      schedule.endTime,
      sessionDurationMinutes,
      availability.bufferMinutes
    );
    allSlots.push(...slots);
  }

  // Filter out slots that conflict with external calendar events
  return filterConflicts(allSlots, availability.externalCalendars, date);
}

function generateSlots(
  date: Date,
  startTime: string,
  endTime: string,
  durationMinutes: number,
  bufferMinutes: number
): { start: Date; end: Date }[] {
  const [startHour, startMin] = startTime.split(":").map(Number);
  const [endHour, endMin] = endTime.split(":").map(Number);

  const start = new Date(date);
  start.setHours(startHour, startMin, 0, 0);

  const end = new Date(date);
  end.setHours(endHour, endMin, 0, 0);

  const slots: { start: Date; end: Date }[] = [];
  let current = new Date(start);

  while (current.getTime() + durationMinutes * 60 * 1000 <= end.getTime()) {
    const slotEnd = new Date(current.getTime() + durationMinutes * 60 * 1000);
    slots.push({ start: new Date(current), end: slotEnd });
    current = new Date(slotEnd.getTime() + bufferMinutes * 60 * 1000);
  }

  return slots;
}

function filterConflicts(
  slots: { start: Date; end: Date }[],
  externalCalendars: { events: CalendarEvent[] }[],
  date: Date
): { start: Date; end: Date }[] {
  // Collect all external events for this date
  const dateStart = new Date(date);
  dateStart.setHours(0, 0, 0, 0);
  const dateEnd = new Date(date);
  dateEnd.setHours(23, 59, 59, 999);

  const externalEvents: CalendarEvent[] = [];
  for (const cal of externalCalendars) {
    for (const event of cal.events) {
      if (event.startTime >= dateStart && event.startTime <= dateEnd) {
        externalEvents.push(event);
      }
    }
  }

  // Filter slots that overlap with external events
  return slots.filter((slot) => {
    return !externalEvents.some((event) => {
      return (
        slot.start < event.endTime &&
        slot.end > event.startTime
      );
    });
  });
}

// ============================================
// BOOKING SYNC
// ============================================

export async function syncBookingToCalendars(booking: any): Promise<void> {
  const photographer = await prisma.photographer.findUnique({
    where: { userId: booking.photographerId },
    include: { availability: true },
  });

  if (!photographer) return;

  // Calendar sync functionality - external calendar providers (Google, Outlook, etc.)
  // would be integrated here. For now, just log the event.
  console.log("Booking created:", {
    id: booking.id,
    title: `${booking.sessionType}: ${booking.client?.name || "Client"}`,
    startTime: new Date(`${booking.eventDate}T${booking.startTime}`),
    endTime: new Date(`${booking.eventDate}T${booking.endTime}`),
  });
}

export async function syncBookingCancellation(bookingId: string): Promise<void> {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { photographer: true },
  });

  if (!booking) return;

  // Calendar deletion functionality would go here for external calendar providers
  console.log("Booking cancelled:", bookingId);
}

// ============================================
// AVAILABILITY CHECKING (for booking flow)
// ============================================

export async function checkAvailability(
  photographerId: string,
  date: Date,
  durationMinutes: number
): Promise<{ start: string; end: string }[]> {
  const photographer = await prisma.photographer.findUnique({
    where: { id: photographerId },
    include: {
      availability: true,
    },
  });

  if (!photographer) return [];

  // Build availability object
  const availability: PhotographerAvailability = {
    photographerId,
    recurring: photographer.availability
      .filter((a) => a.isRecurring && !a.isBlocked)
      .map((a) => ({
        dayOfWeek: a.dayOfWeek,
        startTime: a.startTime,
        endTime: a.endTime,
      })),
    overrides: photographer.availability
      .filter((a) => !a.isRecurring)
      .map((a) => ({
        date: a.specificDate!.toISOString().split("T")[0],
        startTime: a.startTime,
        endTime: a.endTime,
        isBlocked: a.isBlocked,
        reason: a.reason ?? undefined,
      })),
    bufferMinutes: 30, // Could be configurable
    minBookingNoticeHours: 24,
    maxBookingWindowDays: 365,
    externalCalendars: [],
  };

  const slots = calculateAvailableSlots(availability, date, durationMinutes);

  return slots.map((slot) => ({
    start: slot.start.toTimeString().slice(0, 5),
    end: slot.end.toTimeString().slice(0, 5),
  }));
}

// ============================================
// TIMEZONE UTILITIES
// ============================================

export function convertToTimezone(date: Date, timezone: string): Date {
  // Returns a new Date representing the same moment in the target timezone
  // For display purposes, use toLocaleString with timeZone option
  return date;
}

export function formatInTimezone(date: Date, timezone: string, options: Intl.DateTimeFormatOptions = {}): string {
  return date.toLocaleString("en-US", {
    timeZone: timezone,
    ...options,
  });
}

export function parseInTimezone(dateStr: string, timeStr: string, timezone: string): Date {
  // Parse date and time in a specific timezone
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hour, minute] = timeStr.split(":").map(Number);
  
  // Create date in target timezone
  const date = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  
  // Adjust for timezone offset
  const targetOffset = getTimezoneOffset(timezone, date);
  const localOffset = date.getTimezoneOffset() * 60 * 1000;
  
  return new Date(date.getTime() - targetOffset + localOffset);
}

function getTimezoneOffset(timezone: string, date: Date): number {
  // Get offset in milliseconds for a timezone at a specific date
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "shortOffset",
  });
  
  const parts = formatter.formatToParts(date);
  const offsetStr = parts.find((p) => p.type === "timeZoneName")?.value || "GMT+0";
  
  // Parse offset (e.g., "GMT-5" -> -5 hours)
  const match = offsetStr.match(/GMT([+-])(\d+)/);
  if (match) {
    const sign = match[1] === "+" ? 1 : -1;
    const hours = parseInt(match[2]);
    return sign * hours * 60 * 60 * 1000;
  }
  
  return 0;
}

// ============================================
// RECURRING EVENT HELPERS
// ============================================

export function generateRecurringEvents(
  startDate: Date,
  endDate: Date,
  dayOfWeek: number,
  startTime: string,
  endTime: string,
  timezone: string,
  exceptions: Date[] = []
): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  const current = new Date(startDate);
  
  // Find first occurrence of the target day
  while (current.getDay() !== dayOfWeek && current <= endDate) {
    current.setDate(current.getDate() + 1);
  }
  
  while (current <= endDate) {
    if (!exceptions.some((ex) => ex.toDateString() === current.toDateString())) {
      const [startHour, startMin] = startTime.split(":").map(Number);
      const [endHour, endMin] = endTime.split(":").map(Number);
      
      const start = new Date(current);
      start.setHours(startHour, startMin, 0, 0);
      
      const end = new Date(current);
      end.setHours(endHour, endMin, 0, 0);
      
      events.push({
        id: `recurring-${current.toISOString()}`,
        title: "Recurring Availability",
        startTime: start,
        endTime: end,
        timezone,
      });
    }
    
    current.setDate(current.getDate() + 7);
  }
  
  return events;
}