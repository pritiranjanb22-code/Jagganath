"use client";

import { ClientDashboard } from "@/components/portal/ClientDashboard";
import { format } from "@/lib/utils";

export default function ClientDashboardPage() {
  // In a real app, this data would come from server components or API calls
  // For now, using mock data to demonstrate the UI
  
  const mockUser = {
    name: "Emily Rodriguez",
    email: "emily@client.com",
    avatar: "/avatars/emily.jpg",
  };

  const mockStats = {
    upcomingSessions: 2,
    activeGalleries: 3,
    pendingOrders: 1,
    averageRating: 4.8,
  };

  const mockUpcomingSessions = [
    {
      id: "session-1",
      bookingNumber: "BK-7X9K2M",
      eventDate: "2026-06-15",
      startTime: "10:00",
      endTime: "18:00",
      location: "The Grand Ballroom, 123 Main St",
      sessionType: "Wedding",
      packageName: "Premium Wedding",
      photographerName: "Sarah Johnson",
      status: "CONFIRMED",
      balanceDue: 4725,
    },
    {
      id: "session-2",
      bookingNumber: "BK-3P8Q1R",
      eventDate: "2026-07-20",
      startTime: "14:00",
      endTime: "16:00",
      location: "Studio Downtown",
      sessionType: "Portrait",
      packageName: "Family Portraits",
      photographerName: "Mike Chen",
      status: "PENDING",
      balanceDue: 300,
    },
  ];

  const mockActiveGalleries = [
    {
      id: "gallery-1",
      name: "Smith-Johnson Wedding",
      slug: "smith-johnson-wedding",
      coverImage: "/galleries/wedding-cover.jpg",
      expiresAt: "2026-07-15",
      imageCount: 150,
      favoriteCount: 24,
      status: "Active",
      downloadEnabled: true,
    },
    {
      id: "gallery-2",
      name: "Family Portraits - Rodriguez",
      slug: "rodriguez-family-portraits",
      coverImage: "/galleries/family-cover.jpg",
      expiresAt: "2026-08-01",
      imageCount: 75,
      favoriteCount: 12,
      status: "Active",
      downloadEnabled: true,
    },
    {
      id: "gallery-3",
      name: "Corporate Headshots - TechStart",
      slug: "techstart-headshots",
      coverImage: "/galleries/corporate-cover.jpg",
      expiresAt: "2026-06-30",
      imageCount: 50,
      favoriteCount: 8,
      status: "Expiring Soon",
      downloadEnabled: true,
    },
  ];

  const mockRecentOrders = [
    {
      id: "order-1",
      orderNumber: "ORD-7X9K2M",
      status: "SHIPPED",
      totalAmount: 285.00,
      createdAt: "2026-01-10",
      items: [
        { name: "Fine Art Print 8x10", quantity: 2 },
        { name: "Wedding Album - Premium", quantity: 1 },
      ],
    },
    {
      id: "order-2",
      orderNumber: "ORD-3P8Q1R",
      status: "PROCESSING",
      totalAmount: 49.00,
      createdAt: "2026-01-15",
      items: [
        { name: "Wedding Preset Pack", quantity: 1 },
      ],
    },
  ];

  const mockRecentActivity: Array<{
    id: string;
    type: "gallery_ready" | "order_shipped" | "invoice_due" | "session_reminder" | "contract_signed" | "payment_received";
    title: string;
    description: string;
    timestamp: string;
    link?: string;
  }> = [
    {
      id: "act-1",
      type: "gallery_ready",
      title: "Wedding Gallery Ready",
      description: "Your Smith-Johnson Wedding gallery is ready for proofing",
      timestamp: "2026-01-14T10:30:00Z",
      link: "/client/galleries/smith-johnson-wedding",
    },
    {
      id: "act-2",
      type: "order_shipped",
      title: "Order Shipped",
      description: "Order ORD-7X9K2M has been shipped via USPS Priority",
      timestamp: "2026-01-13T14:22:00Z",
      link: "/client/orders/ORD-7X9K2M",
    },
    {
      id: "act-3",
      type: "invoice_due",
      title: "Balance Due Soon",
      description: "Balance of $4,725 due for BK-7X9K2M by May 15",
      timestamp: "2026-01-12T09:00:00Z",
      link: "/client/sessions/session-1",
    },
    {
      id: "act-4",
      type: "session_reminder",
      title: "Session Tomorrow",
      description: "Your family portrait session is tomorrow at 2:00 PM",
      timestamp: "2026-01-19T08:00:00Z",
      link: "/client/sessions/session-2",
    },
    {
      id: "act-5",
      type: "contract_signed",
      title: "Contract Signed",
      description: "Premium Wedding contract signed by both parties",
      timestamp: "2026-01-05T16:45:00Z",
      link: "/client/contracts/contract-1",
    },
  ];

  return (
    <ClientDashboard
      user={mockUser}
      stats={mockStats}
      upcomingSessions={mockUpcomingSessions}
      activeGalleries={mockActiveGalleries}
      recentOrders={mockRecentOrders}
      recentActivity={mockRecentActivity}
      notifications={3}
    />
  );
}