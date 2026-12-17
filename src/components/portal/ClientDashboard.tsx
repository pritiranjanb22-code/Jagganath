"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Calendar, Image, Package, DollarSign, Star, 
  Bell, Plus, ArrowRight, CheckCircle, Clock, 
  AlertCircle, FileText, Download, Eye, MessageSquare, MapPin
} from "lucide-react";
import { format, formatDistanceToNow } from "@/lib/utils";

interface ClientDashboardProps {
  user: {
    name: string;
    email: string;
    avatar?: string;
  };
  stats: {
    upcomingSessions: number;
    activeGalleries: number;
    pendingOrders: number;
    averageRating: number;
  };
  upcomingSessions: Array<{
    id: string;
    bookingNumber: string;
    eventDate: string;
    startTime: string;
    endTime: string;
    location: string;
    sessionType: string;
    packageName: string;
    photographerName: string;
    status: string;
    balanceDue: number;
  }>;
  activeGalleries: Array<{
    id: string;
    name: string;
    slug: string;
    coverImage?: string;
    expiresAt?: string;
    imageCount: number;
    favoriteCount: number;
    status: string;
    downloadEnabled: boolean;
  }>;
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    status: string;
    totalAmount: number;
    createdAt: string;
    items: Array<{ name: string; quantity: number }>;
  }>;
  recentActivity: Array<{
    id: string;
    type: "gallery_ready" | "order_shipped" | "invoice_due" | "session_reminder" | "contract_signed" | "payment_received";
    title: string;
    description: string;
    timestamp: string;
    link?: string;
  }>;
  notifications: number;
  className?: string;
}

export function ClientDashboard({ 
  user, 
  stats, 
  upcomingSessions, 
  activeGalleries, 
  recentOrders, 
  recentActivity, 
  notifications,
  className 
}: ClientDashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "sessions" | "galleries" | "orders" | "activity">("overview");

  const statCards = [
    { 
      label: "Upcoming Sessions", 
      value: stats.upcomingSessions, 
      icon: Calendar, 
      color: "text-blue-500",
      bg: "bg-blue-50",
      link: "/client/sessions"
    },
    { 
      label: "Active Galleries", 
      value: stats.activeGalleries, 
      icon: Image, 
      color: "text-purple-500",
      bg: "bg-purple-50",
      link: "/client/galleries"
    },
    { 
      label: "Pending Orders", 
      value: stats.pendingOrders, 
      icon: Package, 
      color: "text-amber-500",
      bg: "bg-amber-50",
      link: "/client/orders"
    },
    { 
      label: "Average Rating", 
      value: stats.averageRating.toFixed(1), 
      icon: Star, 
      color: "text-yellow-500",
      bg: "bg-yellow-50",
      link: "/client/galleries"
    },
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.avatar || undefined} />
            <AvatarFallback className="text-2xl">
              {user.name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user.name?.split(" ")[0]}!</h1>
            <p className="text-muted-foreground">Here's what's happening with your projects</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications {notifications > 0 && <span className="ml-1 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">{notifications}</span>}
          </Button>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Book Session
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="border-b">
        <nav className="flex gap-1 px-1" role="tablist">
          {[
            { id: "overview", label: "Overview", icon: "🏠" },
            { id: "sessions", label: "Sessions", icon: "📅", count: stats.upcomingSessions },
            { id: "galleries", label: "Galleries", icon: "🖼️", count: stats.activeGalleries },
            { id: "orders", label: "Orders", icon: "📦", count: stats.pendingOrders },
            { id: "activity", label: "Activity", icon: "📋" },
          ].map((tab) => (
            <Button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              size="sm"
              className="px-4 py-2 gap-1"
              onClick={() => setActiveTab(tab.id as any)}
            >
              {tab.icon}
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs">
                  {tab.count}
                </span>
              )}
            </Button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Next Session */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Next Session
                </CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <a href="/client/sessions">View All <ArrowRight className="h-4 w-4 ml-1" /></a>
                </Button>
              </CardHeader>
              <CardContent>
                {upcomingSessions.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingSessions.slice(0, 2).map((session) => (
                      <div key={session.id} className="p-4 bg-muted/50 rounded-lg border">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{session.sessionType}: {session.packageName}</span>
                          <Badge variant={session.status === "CONFIRMED" ? "default" : "outline"}>
                            {session.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(session.eventDate), "MMM d, yyyy")}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {session.startTime} - {session.endTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {session.location}
                          </span>
                        </div>
                        {session.balanceDue > 0 && (
                          <div className="mt-2 text-sm text-amber-600 flex items-center gap-1">
                            <AlertCircle className="h-4 w-4" />
                            Balance due: ${session.balanceDue.toFixed(2)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>No upcoming sessions</p>
                    <Button variant="outline" className="mt-4" asChild>
                      <a href="/book">Book Your First Session</a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Active Galleries */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Image className="h-5 w-5" />
                  Active Galleries
                </CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <a href="/client/galleries">View All <ArrowRight className="h-4 w-4 ml-1" /></a>
                </Button>
              </CardHeader>
              <CardContent>
                {activeGalleries.length > 0 ? (
                  <div className="space-y-3">
                    {activeGalleries.slice(0, 3).map((gallery) => (
                      <div key={gallery.id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                        <div className="h-12 w-12 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                          {gallery.coverImage ? (
                            <img src={gallery.coverImage} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                              <Image className="h-6 w-6" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{gallery.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {gallery.imageCount} images • {gallery.favoriteCount} favorites
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={gallery.expiresAt && new Date(gallery.expiresAt) < new Date() ? "destructive" : "default"}>
                            {gallery.status}
                          </Badge>
                          {gallery.expiresAt && (
                            <span className="text-xs text-muted-foreground">
                              Expires {format(new Date(gallery.expiresAt), "MMM d")}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Image className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>No active galleries</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "sessions" && (
          <Card>
            <CardHeader>
              <CardTitle>All Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingSessions.length > 0 ? (
                <div className="space-y-3">
                  {upcomingSessions.map((session) => (
                    <div key={session.id} className="p-4 bg-muted/50 rounded-lg border flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{session.sessionType} • {session.packageName}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(session.eventDate), "EEEE, MMMM d, yyyy")} at {session.startTime}
                          </p>
                          <p className="text-sm text-muted-foreground">{session.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={session.status === "CONFIRMED" ? "default" : "outline"}>
                          {session.status}
                        </Badge>
                        {session.balanceDue > 0 && (
                          <span className="text-sm text-amber-600">${session.balanceDue.toFixed(2)} due</span>
                        )}
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`/client/sessions/${session.id}`}>View Details</a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No sessions booked yet</p>
                  <Button variant="outline" className="mt-4" asChild>
                    <a href="/book">Book a Session</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {activeTab === "galleries" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Your Galleries</span>
                <Button variant="ghost" size="sm" asChild>
                  <a href="/client/galleries">View All</a>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeGalleries.map((gallery) => (
                    <div key={gallery.id} className="group relative aspect-[4/3] rounded-xl overflow-hidden border">
                      <img 
                        src={gallery.coverImage || "/placeholder-gallery.jpg"} 
                        alt={gallery.name} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <p className="font-medium text-white truncate">{gallery.name}</p>
                        <p className="text-sm text-white/80">{gallery.imageCount} images</p>
                        <div className="mt-2 flex gap-2">
                          <Button size="sm" variant="default" asChild className="flex-1">
                            <a href={`/client/galleries/${gallery.slug}`}>Open Gallery</a>
                          </Button>
                          {gallery.downloadEnabled && (
                            <Button size="sm" variant="outline" className="flex-1 bg-white/10 text-white border-white/30 hover:bg-white/20">
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}

        {activeTab === "orders" && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              {recentOrders.length > 0 ? (
                <div className="space-y-3">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="p-4 bg-muted/50 rounded-lg border flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Package className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{order.orderNumber}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.items.map(i => `${i.name} x${i.quantity}`).join(", ")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant={getOrderStatusVariant(order.status)}>
                          {order.status}
                        </Badge>
                        <span className="font-medium">${order.totalAmount.toFixed(2)}</span>
                        <Button variant="ghost" size="sm" asChild>
                          <a href={`/client/orders/${order.id}`}>View</a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p>No orders yet</p>
                  <Button variant="outline" className="mt-4" asChild>
                    <a href="/shop">Browse Shop</a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {activeTab === "activity" && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div 
                      key={activity.id} 
                      className={cn(
                        "flex items-start gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors",
                        activity.link && "cursor-pointer"
                      )}
                      onClick={() => { if (activity.link) window.location.href = activity.link; }}
                    >
                      <div className={cn(
                        "p-3 rounded-lg flex-shrink-0",
                        getActivityColor(activity.type)
                      )}>
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">{activity.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {formatDistanceToNow(new Date(activity.timestamp))} ago
                        </p>
                      </div>
                      {activity.link && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function getOrderStatusVariant(status: string) {
  switch (status) {
    case "DELIVERED": return "default";
    case "SHIPPED": return "secondary";
    case "PROCESSING": return "outline";
    case "PENDING": return "outline";
    case "CANCELLED": return "destructive";
    default: return "outline";
  }
}

function getActivityColor(type: string) {
  switch (type) {
    case "gallery_ready": return "bg-purple-100 text-purple-600";
    case "order_shipped": return "bg-blue-100 text-blue-600";
    case "invoice_due": return "bg-amber-100 text-amber-600";
    case "session_reminder": return "bg-blue-100 text-blue-600";
    case "contract_signed": return "bg-green-100 text-green-600";
    case "payment_received": return "bg-green-100 text-green-600";
    default: return "bg-gray-100 text-gray-600";
  }
}

function getActivityIcon(type: string) {
  switch (type) {
    case "gallery_ready": return <Image className="h-5 w-5" />;
    case "order_shipped": return <Package className="h-5 w-5" />;
    case "invoice_due": return <FileText className="h-5 w-5" />;
    case "session_reminder": return <Calendar className="h-5 w-5" />;
    case "contract_signed": return <FileText className="h-5 w-5" />;
    case "payment_received": return <DollarSign className="h-5 w-5" />;
    default: return <MessageSquare className="h-5 w-5" />;
  }
}