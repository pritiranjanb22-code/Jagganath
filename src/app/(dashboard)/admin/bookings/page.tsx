"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";
import { BookingsCalendar } from "@/components/admin/BookingsCalendar";

export const dynamic = 'force-dynamic';

export default function AdminBookingsPage() {
  const mockUser = {
    name: "Admin User",
    email: "admin@studio.com",
    avatar: "/avatars/admin.jpg",
    role: "ADMIN",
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
    {
      id: "2",
      bookingNumber: "BK-3P8Q1R",
      eventDate: "2026-07-20",
      startTime: "14:00",
      endTime: "16:00",
      sessionType: "PORTRAIT",
      packageName: "Family Portraits",
      clientName: "James Wilson",
      photographerName: "Mike Chen",
      status: "PENDING",
      balanceDue: 300,
      location: "Studio Downtown",
      venueName: "Studio Downtown",
    },
    {
      id: "3",
      bookingNumber: "BK-9L4M7N",
      eventDate: "2026-06-20",
      startTime: "09:00",
      endTime: "17:00",
      sessionType: "COMMERCIAL",
      packageName: "Full-Day Commercial",
      clientName: "TechStart Inc.",
      photographerName: "Mike Chen",
      status: "DEPOSIT_PAID",
      balanceDue: 3200,
      location: "TechStart HQ",
      venueName: "TechStart HQ",
    },
  ];

  return (
    <AdminLayout user={mockUser} notifications={3}>
      <BookingsCalendar
        bookings={mockBookings}
        photographers={mockPhotographers}
        onBookingClick={(booking) => console.log("Booking clicked:", booking)}
        onCreateBooking={() => console.log("Create booking")}
      />
    </AdminLayout>
  );
}