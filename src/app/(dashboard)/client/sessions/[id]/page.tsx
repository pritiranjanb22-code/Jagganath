"use client";

import { ProjectTimeline, type TimelineEvent } from "@/components/portal/ProjectTimeline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, Clock, MapPin, User, Package, 
  ArrowRight, CheckCircle, Clock as ClockIcon, 
  AlertCircle, FileText, Download, Eye, MessageSquare,
  ChevronLeft, ChevronRight, ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { format, formatDistanceToNow } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default async function ClientSessionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const sessionId = resolvedParams.id;

  // Mock session data - in real app this would come from database
  const mockSession = {
    id: sessionId,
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
    address: "123 Main Street, New York, NY 10001",
    addOns: ["Second Shooter", "Engagement Session", "Wedding Album"],
    timeline: [
      { id: "1", type: "booking_created", title: "Booking Confirmed", description: "Your wedding photography booking has been confirmed", dueDate: "2025-12-01", completedAt: "2025-12-01", status: "COMPLETED", createdAt: "2025-12-01" },
      { id: "2", type: "deposit_paid", title: "Deposit Received", description: "25% deposit of $1,875.00 received", dueDate: "2025-12-05", completedAt: "2025-12-05", status: "COMPLETED", createdAt: "2025-12-05" },
      { id: "3", type: "questionnaire_sent", title: "Questionnaire Sent", description: "Pre-wedding questionnaire sent to you via email", dueDate: "2026-01-15", completedAt: "2026-01-15", status: "COMPLETED", createdAt: "2026-01-15" },
      { id: "4", type: "questionnaire_received", title: "Questionnaire Received", description: "Your completed questionnaire has been received", dueDate: "2026-02-01", completedAt: "2026-02-01", status: "COMPLETED", createdAt: "2026-02-01" },
      { id: "5", type: "timeline_review", title: "Timeline Review", description: "Final timeline review with photographer", dueDate: "2026-05-01", status: "PENDING", createdAt: "2026-01-15" },
      { id: "6", type: "final_payment", title: "Final Payment Due", description: "Remaining balance of $4,725.00 due", dueDate: "2026-05-15", status: "PENDING", createdAt: "2026-01-15" },
      { id: "7", type: "wedding_day", title: "Wedding Day", description: "Your big day! Sarah will capture all the moments", dueDate: "2026-06-15", status: "PENDING", createdAt: "2026-01-15" },
      { id: "8", type: "delivery", title: "Gallery Delivery", description: "Your wedding gallery will be delivered within 30 days", dueDate: "2026-07-15", status: "PENDING", createdAt: "2026-01-15" },
    ] as TimelineEvent[],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-700";
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "in_progress": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case "booking_created": return Calendar;
      case "deposit_paid": return CheckCircle;
      case "questionnaire_sent": case "questionnaire_received": return FileText;
      case "timeline_review": return Clock;
      case "final_payment": return AlertCircle;
      case "wedding_day": return Calendar;
      case "delivery": return Download;
      default: return Calendar;
    }
  };

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/client/sessions" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to Sessions
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href={`/client/sessions/${sessionId}/edit`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                Edit Session
              </Link>
            </Button>
          </div>
        </div>

        {/* Session Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={cn("text-xs", 
                    mockSession.sessionType === "WEDDING" && "bg-rose-100 text-rose-700",
                    mockSession.sessionType === "PORTRAIT" && "bg-blue-100 text-blue-700",
                    mockSession.sessionType === "COMMERCIAL" && "bg-purple-100 text-purple-700",
                    mockSession.sessionType === "EVENT" && "bg-orange-100 text-orange-700",
                    "bg-gray-100 text-gray-700"
                  )}>
                    {mockSession.sessionType}
                  </Badge>
                  <Badge variant="outline" className={cn(
                    mockSession.status === "CONFIRMED" && "bg-green-100 text-green-700",
                    mockSession.status === "PENDING" && "bg-yellow-100 text-yellow-700",
                    mockSession.status === "DEPOSIT_PAID" && "bg-blue-100 text-blue-700",
                    "bg-gray-100 text-gray-700"
                  )}>
                    {mockSession.status}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold">{mockSession.sessionType}: {mockSession.packageName}</h1>
                <p className="text-muted-foreground mt-1">Booking #{mockSession.bookingNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">${mockSession.balanceDue.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Balance Due</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Session Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Session Info */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Session Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Event Date</label>
                  <p className="font-medium">{format(new Date(mockSession.eventDate), "EEEE, MMMM d, yyyy")}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Time</label>
                  <p className="font-medium">{mockSession.startTime} - {mockSession.endTime}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Duration</label>
                  <p className="font-medium">8 hours</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Photographer</label>
                  <p className="font-medium">{mockSession.photographerName}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <label className="text-sm text-muted-foreground">Venue</label>
                <div className="space-y-1">
                  <p className="font-medium">{mockSession.venueName}</p>
                  <p className="text-muted-foreground">{mockSession.address}</p>
                </div>
              </div>

              {mockSession.addOns.length > 0 && (
                <div className="border-t pt-4">
                  <label className="text-sm text-muted-foreground">Add-Ons Included</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {mockSession.addOns.map((addon) => (
                      <Badge key={addon} variant="secondary">{addon}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Project Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ProjectTimeline 
                events={mockSession.timeline}
                onAddMessage={async () => {}}
                onUpdateEvent={async () => {}}
              />
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button asChild>
              <Link href={`/client/sessions/${sessionId}/timeline`}>View Full Timeline</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/client/galleries?session=${sessionId}`}>View Gallery</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/client/messages?session=${sessionId}`}>Message Photographer</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/client/contracts?session=${sessionId}`}>View Contract</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      );
}