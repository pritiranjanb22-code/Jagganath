"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  CheckCircle, Clock, AlertCircle, XCircle, 
  MessageSquare, Send, Paperclip, Camera, 
  Edit, Check, Loader2, ChevronDown, ChevronUp
} from "lucide-react";
import { format, formatDistanceToNow } from "@/lib/utils";

export interface TimelineEvent {
  id: string;
  type: string;
  title: string;
  description?: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "SKIPPED";
  dueDate?: string;
  completedAt?: string;
  assignedTo?: string;
  assigneeName?: string;
  assigneeAvatar?: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

interface ProjectTimelineProps {
  events: TimelineEvent[];
  currentEventId?: string;
  onAddMessage: (eventId: string, content: string) => Promise<void>;
  onUpdateEvent: (eventId: string, updates: Partial<TimelineEvent>) => Promise<void>;
  currentUser?: { id: string; name: string; avatar?: string };
  className?: string;
}

const EVENT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BOOKED: Camera,
  DEPOSIT_PAID: CheckCircle,
  CONTRACT_SENT: Paperclip,
  CONTRACT_SIGNED: CheckCircle,
  SHOOT_DAY: Camera,
  EDITING_STARTED: Edit,
  EDITING_COMPLETE: CheckCircle,
  REVIEW_READY: Camera,
  DELIVERED: CheckCircle,
  ARCHIVED: XCircle,
};

const EVENT_LABELS: Record<string, string> = {
  BOOKED: "Booking Confirmed",
  DEPOSIT_PAID: "Deposit Received",
  CONTRACT_SENT: "Contract Sent",
  CONTRACT_SIGNED: "Contract Signed",
  SHOOT_DAY: "Session Day",
  EDITING_STARTED: "Editing Started",
  EDITING_COMPLETE: "Editing Complete",
  REVIEW_READY: "Gallery Ready for Review",
  DELIVERED: "Files Delivered",
  ARCHIVED: "Project Archived",
};

const STATUS_COLORS = {
  PENDING: "text-gray-500 bg-gray-100 dark:bg-gray-800",
  IN_PROGRESS: "text-blue-600 bg-blue-100 dark:bg-blue-900/30",
  COMPLETED: "text-green-600 bg-green-100 dark:bg-green-900/30",
  SKIPPED: "text-gray-500 bg-gray-100 dark:bg-gray-800",
};

export function ProjectTimeline({ 
  events, 
  currentEventId, 
  onAddMessage, 
  onUpdateEvent,
  currentUser,
  className 
}: ProjectTimelineProps) {
  const [expandedEvents, setExpandedEvents] = useState<Set<string>>(new Set());
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [expandedMessages, setExpandedMessages] = useState<Set<string>>(new Set());

  const toggleExpanded = (eventId: string) => {
    setExpandedEvents(prev => {
      const next = new Set(prev);
      if (next.has(eventId)) next.delete(eventId);
      else next.add(eventId);
      return next;
    });
  };

  const handleSendMessage = async (eventId: string) => {
    if (!newMessage.trim() || sending) return;
    setSending(true);
    try {
      await onAddMessage(eventId, newMessage);
      setNewMessage("");
    } finally {
      setSending(false);
    }
  };

  const getEventIcon = (type: string) => {
    return EVENT_ICONS[type] || Camera;
  };

  const isOverdue = (event: TimelineEvent) => {
    if (!event.dueDate || event.status === "COMPLETED") return false;
    return new Date(event.dueDate) < new Date();
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Project Timeline</h2>
          <p className="text-muted-foreground">Track your project from booking to delivery</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Completed
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            In Progress
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-gray-300" />
            Pending
          </span>
        </div>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted" />

        {events.map((event, index) => {
          const Icon = getEventIcon(event.type);
          const isCurrent = currentEventId === event.id;
          const isExpanded = expandedEvents.has(event.id);
          const overdue = isOverdue(event);

          return (
            <div 
              key={event.id} 
              className={cn("relative pl-14 pb-8", isCurrent && "ring-2 ring-primary ring-offset-2 rounded-lg")}
            >
              {/* Timeline Dot */}
              <div className={cn(
                "absolute left-6 top-0 w-3 h-3 rounded-full border-4 flex-shrink-0 z-10",
                event.status === "COMPLETED" && "bg-green-500 border-green-500",
                event.status === "IN_PROGRESS" && "bg-blue-500 border-blue-500 animate-pulse",
                event.status === "PENDING" && "bg-gray-300 border-gray-300",
                event.status === "SKIPPED" && "bg-gray-400 border-gray-400",
                overdue && "ring-2 ring-red-500 ring-offset-2"
              )}>
                {event.status === "COMPLETED" && (
                  <CheckCircle className="w-3 h-3 text-white mx-auto my-[1px]" />
                )}
              </div>

              {/* Connecting Line */}
              {index < events.length - 1 && (
                <div className="absolute left-7 top-8 bottom-0 w-0.5 bg-muted" />
              )}

              {/* Event Card */}
              <Card className={cn(
                "relative overflow-hidden transition-all",
                isCurrent && "ring-2 ring-primary",
                overdue && "border-red-200 dark:border-red-800"
              )}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Event Info */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={cn(
                        "p-2 rounded-lg flex-shrink-0",
                        event.status === "COMPLETED" && "bg-green-100 text-green-600",
                        event.status === "IN_PROGRESS" && "bg-blue-100 text-blue-600",
                        event.status === "PENDING" && "bg-gray-100 text-gray-600",
                        event.status === "SKIPPED" && "bg-gray-100 text-gray-400"
                      )}>
                        <Icon className="h-5 w-5" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold truncate">{EVENT_LABELS[event.type] || event.title}</h3>
                          <span className={cn(
                            "px-2 py-0.5 text-xs rounded-full",
                            STATUS_COLORS[event.status as keyof typeof STATUS_COLORS]
                          )}>
                            {event.status.replace("_", " ")}
                          </span>
                          {overdue && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-red-100 text-red-700">
                              Overdue
                            </span>
                          )}
                          {isCurrent && (
                            <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary">
                              Current
                            </span>
                          )}
                        </div>
                        
                        {event.description && (
                          <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                        )}

                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                          {event.dueDate && (
                            <span className={cn(
                              "flex items-center gap-1",
                              overdue && "text-red-600"
                            )}>
                              <Clock className="h-4 w-4" />
                              Due: {format(new Date(event.dueDate), "MMM d, yyyy")}
                            </span>
                          )}
                          {event.completedAt && (
                            <span className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="h-4 w-4" />
                              Completed {formatDistanceToNow(new Date(event.completedAt))}
                            </span>
                          )}
                          {event.assigneeName && (
                            <span className="flex items-center gap-1">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={event.assigneeAvatar || undefined} />
                                <AvatarFallback>{event.assigneeName?.charAt(0)}</AvatarFallback>
                              </Avatar>
                              {event.assigneeName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expand/Collapse */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => toggleExpanded(event.id)}
                      aria-label={isExpanded ? "Collapse" : "Expand"}
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </div>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t space-y-4 animate-slide-in-from-top">
                      {/* Metadata */}
                      {event.metadata && Object.keys(event.metadata).length > 0 && (
                        <div className="bg-muted/50 rounded-lg p-4">
                          <h4 className="font-medium mb-2">Details</h4>
                          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            {Object.entries(event.metadata).map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <dt className="text-muted-foreground">{key.replace(/_/g, " ")}</dt>
                                <dd className="font-medium">{String(value)}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}

                      {/* Actions */}
                      {event.status === "PENDING" && (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => onUpdateEvent(event.id, { status: "IN_PROGRESS" })}
                          >
                            Start
                          </Button>
                          <Button 
                            size="sm" 
                            onClick={() => onUpdateEvent(event.id, { status: "COMPLETED", completedAt: new Date().toISOString() })}
                          >
                            Mark Complete
                          </Button>
                        </div>
                      )}

                      {event.status === "IN_PROGRESS" && (
                        <Button 
                          size="sm" 
                          onClick={() => onUpdateEvent(event.id, { status: "COMPLETED", completedAt: new Date().toISOString() })}
                        >
                          Mark Complete
                        </Button>
                      )}

                      {/* Communication Thread */}
                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">Communication</h4>
                          <Button variant="ghost" size="icon" onClick={() => setExpandedMessages(prev => {
                            const next = new Set(prev);
                            if (next.has(event.id)) next.delete(event.id);
                            else next.add(event.id);
                            return next;
                          })}>
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                        </div>

                        {expandedMessages.has(event.id) && (
                          <div className="space-y-3 mt-3">
                            {/* Messages would be rendered here */}
                            <div className="text-center text-muted-foreground py-4">
                              No messages yet. Start the conversation!
                            </div>

                            {/* Send Message */}
                            <div className="flex gap-2">
                              <Textarea
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type a message..."
                                rows={2}
                                className="flex-1"
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSendMessage(event.id);
                                  }
                                }}
                              />
                              <Button 
                                onClick={() => handleSendMessage(event.id)} 
                                disabled={!newMessage.trim() || sending}
                              >
                                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

      {events.length === 0 && (
        <div className="text-center py-12">
          <Camera className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-medium">No timeline events yet</h3>
          <p className="text-muted-foreground mt-1">Timeline events will appear as your project progresses</p>
        </div>
      )}
    </div>
  );
}