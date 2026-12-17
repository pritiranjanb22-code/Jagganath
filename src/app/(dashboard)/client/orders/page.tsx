"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Package, Truck, CreditCard, CheckCircle, Clock,
  AlertCircle, Download, Eye, MessageSquare, ArrowLeft,
  Filter, ChevronDown, Search
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function ClientOrdersPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Mock orders data
  const mockOrders = [
    {
      id: "1",
      orderNumber: "ORD-2026-001234",
      status: "PROCESSING",
      paymentStatus: "PAID",
      fulfillmentStatus: "PROCESSING",
      totalAmount: 989.65,
      createdAt: "2026-01-15",
      estimatedDelivery: "2026-02-15",
      items: [
        { name: "Premium Wedding Album", quantity: 1, price: 599.00 },
        { name: "Parent Albums (Set of 2)", quantity: 2, price: 195.00 },
      ],
      trackingNumber: null,
      timeline: [
        { id: "1", title: "Order Placed", description: "Your order has been received", date: "2026-01-15", status: "completed" },
        { id: "2", title: "Payment Confirmed", description: "Payment of $989.65 received", date: "2026-01-15", status: "completed" },
        { id: "3", title: "Production Started", description: "Your album is being crafted", date: "2026-01-18", status: "completed" },
        { id: "4", title: "Quality Check", description: "Final quality inspection", date: "2026-01-25", status: "pending" },
        { id: "5", title: "Shipped", description: "Order shipped via FedEx", date: "2026-01-28", status: "pending" },
      ],
    },
    {
      id: "2",
      orderNumber: "ORD-2026-001156",
      status: "DELIVERED",
      paymentStatus: "PAID",
      fulfillmentStatus: "DELIVERED",
      totalAmount: 349.00,
      createdAt: "2025-11-20",
      estimatedDelivery: "2025-12-10",
      items: [
        { name: "Canvas Print 24x36", quantity: 1, price: 299.00 },
        { name: "Gift Box", quantity: 1, price: 50.00 },
      ],
      trackingNumber: "1Z999AA10123456784",
      timeline: [
        { id: "1", title: "Order Placed", description: "Your order has been received", date: "2025-11-20", status: "completed" },
        { id: "2", title: "Payment Confirmed", description: "Payment of $349.00 received", date: "2025-11-20", status: "completed" },
        { id: "3", title: "Printed & Packed", description: "Canvas printed and carefully packed", date: "2025-11-25", status: "completed" },
        { id: "4", title: "Shipped", description: "Shipped via FedEx Ground", date: "2025-11-28", status: "completed" },
        { id: "5", title: "Delivered", description: "Delivered to your address", date: "2025-12-05", status: "completed" },
      ],
    },
    {
      id: "3",
      orderNumber: "ORD-2026-001089",
      status: "SHIPPED",
      paymentStatus: "PAID",
      fulfillmentStatus: "SHIPPED",
      totalAmount: 1250.00,
      createdAt: "2026-01-10",
      estimatedDelivery: "2026-01-25",
      items: [
        { name: "Metal Print 30x40", quantity: 1, price: 899.00 },
        { name: "Acrylic Block 8x10", quantity: 2, price: 175.00 },
      ],
      trackingNumber: "1Z999AA10123456785",
      timeline: [
        { id: "1", title: "Order Placed", description: "Your order has been received", date: "2026-01-10", status: "completed" },
        { id: "2", title: "Payment Confirmed", description: "Payment of $1,250.00 received", date: "2026-01-10", status: "completed" },
        { id: "3", title: "Production Complete", description: "Items printed and ready to ship", date: "2026-01-15", status: "completed" },
        { id: "4", title: "Shipped", description: "Shipped via UPS Next Day Air", date: "2026-01-18", status: "completed" },
        { id: "5", title: "Out for Delivery", description: "Out for delivery today", date: "2026-01-22", status: "pending" },
      ],
    },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "DELIVERED": return "default";
      case "SHIPPED": return "secondary";
      case "PROCESSING": return "outline";
      case "PENDING": return "outline";
      case "CANCELLED": return "destructive";
      default: return "outline";
    }
  };

  const getPaymentStatusVariant = (status: string) => {
    switch (status) {
      case "PAID": return "bg-green-100 text-green-700";
      case "PENDING": return "bg-yellow-100 text-yellow-700";
      case "FAILED": return "bg-red-100 text-red-700";
      case "REFUNDED": return "bg-gray-100 text-gray-700";
      case "PARTIAL": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const filteredOrders = mockOrders.filter((order) => {
    if (statusFilter !== "all" && order.status !== statusFilter) return false;
    if (searchQuery && !order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const mockUser = {
    name: "Emily Rodriguez",
    email: "emily@client.com",
    avatar: "/avatars/emily.jpg",
  };

  const mockStats = {
    upcomingSessions: 2,
    activeGalleries: 3,
    pendingOrders: mockOrders.filter(o => o.status !== "DELIVERED" && o.status !== "CANCELLED").length,
    averageRating: 4.8,
  };

  const mockUpcomingSessions = [
    {
      id: "1",
      bookingNumber: "BK-7X9K2M",
      eventDate: "2026-06-15",
      startTime: "10:00",
      endTime: "18:00",
      location: "The Grand Ballroom",
      sessionType: "WEDDING",
      packageName: "Premium Wedding",
      photographerName: "Sarah Johnson",
      status: "CONFIRMED",
      balanceDue: 4725,
    },
    {
      id: "2",
      bookingNumber: "BK-3P8Q1R",
      eventDate: "2026-07-20",
      startTime: "14:00",
      endTime: "16:00",
      location: "Studio Downtown",
      sessionType: "PORTRAIT",
      packageName: "Family Portraits",
      photographerName: "Mike Chen",
      status: "PENDING",
      balanceDue: 300,
    },
  ];

  const mockActiveGalleries = [
    {
      id: "1",
      name: "Sarah & James Wedding",
      slug: "sarah-james-wedding",
      coverImage: "/portfolio/wedding-1.jpg",
      expiresAt: "2026-09-15",
      imageCount: 847,
      favoriteCount: 52,
      status: "ACTIVE",
      downloadEnabled: true,
    },
    {
      id: "2",
      name: "Family Portraits",
      slug: "family-portraits",
      coverImage: "/portfolio/portrait-1.jpg",
      expiresAt: "2026-08-20",
      imageCount: 156,
      favoriteCount: 23,
      status: "ACTIVE",
      downloadEnabled: true,
    },
  ];

  const mockRecentOrders = mockOrders.slice(0, 3);

  const mockRecentActivity = [
    {
      id: "1",
      type: "order_shipped" as const,
      title: "Order Shipped",
      description: "Your order ORD-2026-001234 has been shipped",
      timestamp: "2026-01-18T10:30:00Z",
      link: "/client/orders/1",
    },
    {
      id: "2",
      type: "order_shipped" as const,
      title: "Order Delivered",
      description: "Your order ORD-2026-001156 has been delivered",
      timestamp: "2025-12-05T14:20:00Z",
      link: "/client/orders/2",
    },
  ];

  const mockNotifications = 3;

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">My Orders</h1>
            <p className="text-muted-foreground">Track and manage your orders</p>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2">
            <Button>
              <Package className="h-4 w-4 mr-2" />
              Shop Products
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="all">All Statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="PROCESSING">Processing</option>
                  <option value="SHIPPED">Shipped</option>
                  <option value="DELIVERED">Delivered</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium">No orders found</h3>
                <p className="text-muted-foreground mt-1">
                  {searchQuery || statusFilter !== "all"
                    ? "Try adjusting your filters"
                    : "You haven't placed any orders yet"}
                </p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/shop">Browse Products</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card key={order.id}>
                <CardHeader className="flex flex-row items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Order {order.orderNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        Placed {format(new Date(order.createdAt), "MMM d, yyyy")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                    <Badge variant="outline" className={cn(getPaymentStatusVariant(order.paymentStatus))}>
                      {order.paymentStatus}
                    </Badge>
                    <span className="font-medium">${order.totalAmount.toFixed(2)}</span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/client/orders/${order.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{item.name}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity} \u2022 ${item.price.toFixed(2)} each</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="font-medium">Total</span>
                      <span className="font-bold text-lg">${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
  );
}