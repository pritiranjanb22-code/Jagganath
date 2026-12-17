import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateAvailableSlots } from "@/lib/calendar";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const { searchParams } = new URL(request.url);
    
    const photographerId = searchParams.get("photographerId");
    const dateParam = searchParams.get("date");
    const durationMinutes = parseInt(searchParams.get("durationMinutes") || "60");

    if (!photographerId || !dateParam) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
    }

    const date = new Date(dateParam);
    if (isNaN(date.getTime())) {
      return NextResponse.json({ error: "Invalid date" }, { status: 400 });
    }

    // Get photographer with availability and calendars
    const photographer = await prisma.photographer.findUnique({
      where: { id: photographerId },
      include: {
        availability: true,
      },
    });

    if (!photographer) {
      return NextResponse.json({ error: "Photographer not found" }, { status: 404 });
    }

    // Check existing bookings for this date
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const existingBookings = await prisma.booking.findMany({
      where: {
        photographerId,
        eventDate: {
          gte: startOfDay,
          lte: endOfDay,
        },
        status: { in: ["PENDING", "CONFIRMED", "DEPOSIT_PAID", "FULLY_PAID"] },
      },
      select: { startTime: true, endTime: true },
    });

    // Build availability object
    const availability = {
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
          reason: a.reason || undefined,
        })),
      bufferMinutes: 30,
      minBookingNoticeHours: 24,
      maxBookingWindowDays: 365,
      externalCalendars: [],
    };

    // Check for blocked day override
    const dateStr = date.toISOString().split("T")[0];
    const dayOverride = availability.overrides.find((o) => o.date === dateStr);
    if (dayOverride?.isBlocked) {
      return NextResponse.json({ slots: [] });
    }

    // Calculate available slots
    const slots = calculateAvailableSlots(availability, date, durationMinutes);

    // Filter out slots that conflict with existing bookings
    const availableSlots = slots.filter((slot) => {
      return !existingBookings.some((booking) => {
        const bookingStart = new Date(`2000-01-01T${booking.startTime}`);
        const bookingEnd = new Date(`2000-01-01T${booking.endTime}`);
        return slot.start < bookingEnd && slot.end > bookingStart;
      });
    });

    // Format slots for frontend
    const formattedSlots = availableSlots.map((slot) => ({
      start: slot.start.toTimeString().slice(0, 5),
      end: slot.end.toTimeString().slice(0, 5),
      available: true,
    }));

    return NextResponse.json({ slots: formattedSlots });
  } catch (error) {
    console.error("GET /api/bookings/availability error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}