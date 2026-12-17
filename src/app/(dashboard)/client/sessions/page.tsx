"use client";

import { useState } from "react";
import { ClientDashboard } from "@/components/portal/ClientDashboard";
import { ProjectTimeline, type TimelineEvent } from "@/components/portal/ProjectTimeline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, Clock, MapPin, User, Package, 
  ArrowRight, CheckCircle, Clock as ClockIcon, 
  AlertCircle, FileText, Download, Eye, MessageSquare,
  ChevronLeft, ChevronRight
} from "lucide-react";
import { format, formatDistanceToNow } from "@/lib/utils";

export default function ClientSessionsPage() {
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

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

  const mockSessions = [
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
      questionnaire: {
        ceremonyTime: "16:00",
        receptionEndTime: "23:00",
        gettingReady: true,
        firstLook: true,
        specialShots: "First look, grandparents, venue details",
        vendors: "Planner: Jane Doe, Florist: Bloom Co, DJ: Mike Sound",
      },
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
      questionnaire: {
        sessionStyle: "Natural/Lifestyle",
        outfitChanges: "2",
        locationIdeas: "Central Park, Brooklyn Bridge",
        props: "Blankets, books",
      },
    },
  ];

  const mockTimelineEvents: TimelineEvent[] = [
    { id: "1", type: "BOOKED", title: "Booking Confirmed", description: "Premium Wedding Package selected", status: "COMPLETED", dueDate: "2026-01-01", completedAt: "2026-01-01T10:00:00Z", createdAt: "2026-01-01T10:00:00Z" },
    { id: "2", type: "DEPOSIT_PAID", title: "Deposit Received", description: "Deposit of $1,575 received", status: "COMPLETED", dueDate: "2026-01-01", completedAt: "2026-01-01T10:05:00Z", createdAt: "2026-01-01T10:05:00Z" },
    { id: "3", type: "CONTRACT_SENT", title: "Contract Sent", description: "Contract sent for e-signature", status: "COMPLETED", dueDate: "2026-01-02", completedAt: "2026-01-02T14:00:00Z", createdAt: "2026-01-02T14:00:00Z" },
    { id: "4", type: "CONTRACT_SIGNED", title: "Contract Signed", description: "Signed by both parties", status: "COMPLETED", dueDate: "2026-01-05", completedAt: "2026-01-05T16:45:00Z", createdAt: "2026-01-05T16:45:00Z" },
    { id: "5", type: "SHOOT_DAY", title: "Session Day", description: "10:00 AM - 6:00 PM • The Grand Ballroom", status: "PENDING", dueDate: "2026-06-15", createdAt: "2026-06-15T10:00:00Z" },
    { id: "6", type: "EDITING_STARTED", title: "Editing Started", description: "Culling complete, editing in progress", status: "PENDING", dueDate: "2026-06-16", createdAt: "2026-06-16T09:00:00Z" },
    { id: "7", type: "EDITING_COMPLETE", title: "Editing Complete", description: "All 500+ images edited", status: "PENDING", dueDate: "2026-07-10", createdAt: "2026-07-10T14:00:00Z" },
    { id: "8", type: "REVIEW_READY", title: "Gallery Ready for Review", description: "Gallery published for proofing", status: "PENDING", dueDate: "2026-07-12", createdAt: "2026-07-12T10:00:00Z" },
    { id: "9", type: "DELIVERED", title: "Files Delivered", description: "Final files delivered via secure download", status: "PENDING", dueDate: "2026-07-22", createdAt: "2026-07-22T15:00:00Z" },
    { id: "10", type: "ARCHIVED", title: "Project Archived", description: "Gallery moved to cold storage", status: "PENDING", dueDate: "2026-08-22", createdAt: "2026-08-22T10:00:00Z" },
  ];

  if (selectedSession) {
    const session = mockSessions.find(s => s.id === selectedSession);
    if (!session) return <div>Session not found</div>;

    return (
      <ProjectTimeline
        events={mockTimelineEvents}
        currentEventId={mockTimelineEvents[4].id}
        onAddMessage={async (eventId, content) => console.log("Message:", eventId, content)}
        onUpdateEvent={async (eventId, updates) => console.log("Update event:", eventId, updates)}
        currentUser={{ id: "user-1", name: "Emily Rodriguez", avatar: "/avatars/emily.jpg" }}
      />
    );
  }

  return (
    <ClientDashboard
      user={{
        name: "Emily Rodriguez",
        email: "emily@client.com",
        avatar: "/avatars/emily.jpg",
      }}
      stats={{
        upcomingSessions: 2,
        activeGalleries: 3,
        pendingOrders: 1,
        averageRating: 4.8,
      }}
      upcomingSessions={[]}
      activeGalleries={[]}
      recentOrders={[]}
      recentActivity={[]}
      notifications={3}
    />
  );
}