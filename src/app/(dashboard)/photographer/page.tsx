"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";
import { BookingsCalendar } from "@/components/admin/BookingsCalendar";

export const dynamic = 'force-dynamic';

export default function PhotographerDashboardPage() {
  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah@studio.com",
    avatar: "/avatars/sarah.jpg",
    role: "PHOTOGRAPHER",
  };

  const mockPhotographers = [
    { id: "1", name: "Sarah Johnson" },
    { id: "2", name: "Mike Chen" },
    { id: "3", name: "Emma Davis" },
  ];

  const mockBookings = [
    {
      id: "1",
      bookingNumber: "BK-7X9K2M",
      eventDate: "2026-06-15",
      startTime: "10:00",
      endTime: "18:00",
      sessionType: "WEDDING",
      packageName: "Premium Wedding",
      clientName: "Emily Rodriguez",
      photographerName: "Sarah Johnson",
      status: "CONFIRMED",
      balanceDue: 4725,
      location: "The Grand Ballroom",
      venueName: "The Grand Ballroom",
    },
  ];

  return (
    <AdminLayout user={mockUser} notifications={2}>
      <BookingsCalendar
        bookings={mockBookings}
        photographers={mockPhotographers}
        onBookingClick={(booking) => console.log("Booking clicked:", booking)}
        onCreateBooking={() => console.log("Create booking")}
      />
    </AdminLayout>
  );
}