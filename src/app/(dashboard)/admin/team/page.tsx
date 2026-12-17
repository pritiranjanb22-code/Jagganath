"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";
import { TeamManager } from "@/components/admin/TeamManager";

export const dynamic = 'force-dynamic';

export default function AdminTeamPage() {
  const mockUser = {
    name: "Admin User",
    email: "admin@studio.com",
    avatar: "/avatars/admin.jpg",
    role: "ADMIN",
  };

  const mockPhotographers = [
    {
      id: "1",
      user: {
        id: "user-1",
        name: "Sarah Johnson",
        email: "sarah@studio.com",
        avatar: "/avatars/sarah.jpg",
        phone: "+1-555-0101",
        role: "PHOTOGRAPHER",
      },
      bio: "Award-winning wedding and portrait photographer",
      specialties: ["WEDDING", "PORTRAIT", "ENGAGEMENT", "FAMILY"],
      experienceYears: 12,
      baseLocation: "New York, NY",
      hourlyRate: 400,
      dayRate: 3000,
      isActive: true,
      stripeAccountId: "acct_123",
      totalBookings: 156,
      totalRevenue: 468000,
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      user: {
        id: "user-2",
        name: "Mike Chen",
        email: "mike@studio.com",
        avatar: "/avatars/mike.jpg",
        phone: "+1-555-0102",
        role: "PHOTOGRAPHER",
      },
      bio: "Commercial and product photographer",
      specialties: ["COMMERCIAL", "PRODUCT", "REAL_ESTATE", "HEADSHOT"],
      experienceYears: 8,
      baseLocation: "Los Angeles, CA",
      hourlyRate: 350,
      dayRate: 2500,
      isActive: true,
      stripeAccountId: "acct_456",
      totalBookings: 89,
      totalRevenue: 267000,
      createdAt: "2024-03-22",
    },
    {
      id: "3",
      user: {
        id: "user-3",
        name: "Emma Davis",
        email: "emma@studio.com",
        avatar: "/avatars/emma.jpg",
        phone: "+1-555-0103",
        role: "PHOTOGRAPHER",
      },
      bio: "Event and documentary photographer",
      specialties: ["EVENT", "WEDDING", "COMMERCIAL"],
      experienceYears: 6,
      baseLocation: "Chicago, IL",
      hourlyRate: 300,
      dayRate: 2200,
      isActive: true,
      stripeAccountId: null,
      totalBookings: 45,
      totalRevenue: 99000,
      createdAt: "2024-06-10",
    },
  ];

  return (
    <AdminLayout user={mockUser} notifications={3}>
      <TeamManager
        photographers={mockPhotographers}
        onInvite={async (email, role) => console.log("Invite:", email, role)}
        onUpdate={async (id, data) => console.log("Update:", id, data)}
        onDelete={async (id) => console.log("Delete:", id)}
        onToggleActive={async (id, active) => console.log("Toggle:", id, active)}
        onConnectStripe={async (id) => console.log("Connect Stripe:", id)}
      />
    </AdminLayout>
  );
}