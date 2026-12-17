"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Package,
  Truck,
  CreditCard,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Eye,
  MessageSquare,
  ArrowLeft,
  Package as PackageIcon,
  CreditCard as CreditCardIcon,
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default async function ClientOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;

  const mockOrder = {
    id: orderId,
    orderNumber: "ORD-2026-001234",
    status: "PROCESSING",
    paymentStatus: "PAID",
    fulfillmentStatus: "PROCESSING",
    items: [
      {
        id: "1",
        name: "Premium Wedding Album - 12x12",
        quantity: 1,
        price: 450,
        total: 450,
        thumbnail: "/portfolio/wedding-1.jpg",
        variant: "Leather Cover / 50 Pages",
        status: "PROCESSING",
        trackingNumber: null,
      },
      {
        id: "2",
        name: "Parent Albums - 8x8 (Set of 2)",
        quantity: 2,
        price: 180,
        total: 360,
        thumbnail: "/portfolio/portrait-1.jpg",
        variant: "Soft Cover / 30 Pages",
        status: "PROCESSING",
        trackingNumber: null,
      },
      {
        id: "3",
        name: "USB Drive with High-Res Images",
        quantity: 1,
        price: 75,
        total: 75,
        thumbnail: "/portfolio/commercial-1.jpg",
        variant: "128GB Crystal USB",
        status: "SHIPPED",
        trackingNumber: "1Z999AA10123456784",
      },
    ],
    subtotal: 885,
    tax: 79.65,
    shipping: 25,
    discount: 0,
    total: 989.65,
    shippingAddress: {
      name: "Emily Rodriguez",
      line1: "123 Main Street",
      line2: "Apt 4B",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      country: "USA",
      phone: "+1-555-0123",
    },
    billingAddress: {
      name: "Emily Rodriguez",
      line1: "123 Main Street",
      line2: "Apt 4B",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      country: "USA",
    },
    paymentMethod: "Credit Card ending in 4242",
    createdAt: "2026-01-15T10:30:00Z",
    updatedAt: "2026-01-20T14:22:00Z",
    estimatedDelivery: "2026-02-15",
    notes: "Rush processing requested. Please ensure leather cover is black.",
    timeline: [
      { id: "1", type: "order_placed", title: "Order Placed", description: "Order #ORD-2026-001234 confirmed", date: "2026-01-15T10:30:00Z", status: "completed" },
      { id: "2", type: "payment_received", title: "Payment Received", description: "Payment of $989.65 received via Credit Card", date: "2026-01-15T10:35:00Z", status: "completed" },
      { id: "3", type: "processing", title: "Order Processing", description: "Items sent to production", date: "2026-01-16T09:00:00Z", status: "completed" },
      { id: "4", type: "production", title: "In Production", description: "Album and prints being crafted", date: "2026-01-20T14:22:00Z", status: "completed" },
      { id: "5", type: "shipped", title: "Partially Shipped", description: "USB drive shipped with tracking 1Z999AA10123456784", date: "2026-01-25T10:00:00Z", status: "completed" },
      { id: "6", type: "ready", title: "Ready to Ship", description: "Album and parent albums ready for shipment", date: "2026-02-01", status: "pending" },
      { id: "7", type: "delivered", title: "Estimated Delivery", description: "Expected delivery by February 15, 2026", date: "2026-02-15", status: "pending" },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING": return "bg-yellow-100 text-yellow-700";
      case "PROCESSING": return "bg-blue-100 text-blue-700";
      case "SHIPPED": return "bg-purple-100 text-purple-700";
      case "DELIVERED": return "bg-green-100 text-green-700";
      case "CANCELLED": return "bg-red-100 text-red-700";
      case "REFUNDED": return "bg-gray-100 text-gray-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "PAID": return "bg-green-100 text-green-700";
      case "PENDING": return "bg-yellow-100 text-yellow-700";
      case "FAILED": return "bg-red-100 text-red-700";
      case "REFUNDED": return "bg-gray-100 text-gray-700";
      case "PARTIAL": return "bg-blue-100 text-blue-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getFulfillmentStatusColor = (status: string) => {
    switch (status) {
      case "PENDING": return "bg-yellow-100 text-yellow-700";
      case "PROCESSING": return "bg-blue-100 text-blue-700";
      case "SHIPPED": return "bg-purple-100 text-purple-700";
      case "DELIVERED": return "bg-green-100 text-green-700";
      case "FAILED": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link href="/client" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5"></path>
            <path d="M12 19l-7-7 7-7"></path>
          </svg>
          Back to Dashboard
        </Link>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/client/orders/${orderId}/invoice`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              Download Invoice
            </Link>
          </Button>
        </div>
      </div>

      {/* Order Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge className={cn(
                  mockOrder.status === "PENDING" && "bg-yellow-100 text-yellow-700",
                  mockOrder.status === "PROCESSING" && "bg-blue-100 text-blue-700",
                  mockOrder.status === "SHIPPED" && "bg-purple-100 text-purple-700",
                  mockOrder.status === "DELIVERED" && "bg-green-100 text-green-700",
                  mockOrder.status === "CANCELLED" && "bg-red-100 text-red-700",
                  mockOrder.status === "REFUNDED" && "bg-gray-100 text-gray-700",
                  "bg-gray-100 text-gray-700"
                )}>
                  {mockOrder.status}
                </Badge>
                <Badge variant="outline" className={cn(
                  mockOrder.paymentStatus === "PAID" && "bg-green-100 text-green-700",
                  mockOrder.paymentStatus === "PENDING" && "bg-yellow-100 text-yellow-700",
                  mockOrder.paymentStatus === "FAILED" && "bg-red-100 text-red-700",
                  mockOrder.paymentStatus === "REFUNDED" && "bg-gray-100 text-gray-700",
                  mockOrder.paymentStatus === "PARTIAL" && "bg-blue-100 text-blue-700",
                  "bg-gray-100 text-gray-700"
                )}>
                  Payment: {mockOrder.paymentStatus}
                </Badge>
                <Badge variant="outline" className={cn(
                  mockOrder.fulfillmentStatus === "SHIPPED" && "bg-purple-100 text-purple-700",
                  mockOrder.fulfillmentStatus === "PROCESSING" && "bg-blue-100 text-blue-700",
                  mockOrder.fulfillmentStatus === "DELIVERED" && "bg-green-100 text-green-700",
                  mockOrder.fulfillmentStatus === "PENDING" && "bg-yellow-100 text-yellow-700",
                  "bg-gray-100 text-gray-700"
                )}>
                  Fulfillment: {mockOrder.fulfillmentStatus}
                </Badge>
              </div>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl font-bold">Order #{mockOrder.orderNumber}</h1>
                <span className="text-muted-foreground">Placed {format(new Date(mockOrder.createdAt), "MMM d, yyyy")}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">${mockOrder.total.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Order Total</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Order Items ({mockOrder.items.length})
                <Badge variant="outline">{mockOrder.items.length} items</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrder.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.variant}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className={cn(
                          item.status === "SHIPPED" && "bg-purple-100 text-purple-700",
                          item.status === "PROCESSING" && "bg-blue-100 text-blue-700",
                          "bg-gray-100 text-gray-700"
                        )}>
                          {item.status}
                        </Badge>
                        {item.trackingNumber && (
                          <Badge variant="secondary">
                            Tracking: {item.trackingNumber}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Order Items ({mockOrder.items.length})
                  <Badge variant="outline">{mockOrder.items.length} items</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                      <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={item.thumbnail}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.variant}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className={cn(
                            item.status === "SHIPPED" && "bg-purple-100 text-purple-700",
                            item.status === "PROCESSING" && "bg-blue-100 text-blue-700",
                            "bg-gray-100 text-gray-700"
                          )}>
                            {item.status}
                          </Badge>
                          {item.trackingNumber && (
                            <Badge variant="secondary">
                              Tracking: {item.trackingNumber}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal ({mockOrder.items.length} items)</span>
                    <span>${mockOrder.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>${mockOrder.shipping.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${mockOrder.tax.toLocaleString()}</span>
                  </div>
                  {mockOrder.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${mockOrder.discount.toLocaleString()}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${mockOrder.total.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <address className="not-italic space-y-1">
                    <p className="font-medium">{mockOrder.shippingAddress.name}</p>
                    <p>{mockOrder.shippingAddress.line1}</p>
                    {mockOrder.shippingAddress.line2 && <p>{mockOrder.shippingAddress.line2}</p>}
                    <p>{mockOrder.shippingAddress.city}, {mockOrder.shippingAddress.state} {mockOrder.shippingAddress.postalCode}</p>
                    <p>{mockOrder.shippingAddress.country}</p>
                    <p className="mt-2"><a href={`tel:${mockOrder.shippingAddress.phone}`} className="text-muted-foreground hover:text-foreground">{mockOrder.shippingAddress.phone}</a></p>
                  </address>
                </CardContent>
              </Card>

              {mockOrder.notes && (
                <Card className="border-amber-200 bg-amber-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-amber-800">
                      <AlertCircle className="h-5 w-5" />
                      Order Notes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-amber-900">{mockOrder.notes}</p>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Payment Method</span>
                    <span className="font-medium">{mockOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Status</span>
                    <Badge className={cn(
                      mockOrder.paymentStatus === "PAID" && "bg-green-100 text-green-700",
                      mockOrder.paymentStatus === "PENDING" && "bg-yellow-100 text-yellow-700",
                      "bg-gray-100 text-gray-700"
                    )}>
                      {mockOrder.paymentStatus}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Fulfillment Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span>Status</span>
                    <Badge className={cn(
                      mockOrder.fulfillmentStatus === "SHIPPED" && "bg-purple-100 text-purple-700",
                      mockOrder.fulfillmentStatus === "PROCESSING" && "bg-blue-100 text-blue-700",
                      "bg-gray-100 text-gray-700"
                    )}>
                      {mockOrder.fulfillmentStatus}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Delivery</span>
                    <span className="font-medium">{format(new Date(mockOrder.estimatedDelivery), "MMM d, yyyy")}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

        <Card>
          <CardHeader>
            <CardTitle>Order Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockOrder.timeline.map((event) => (
                <div key={event.id} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{event.title}</h4>
                      <span className="text-sm text-muted-foreground">{format(new Date(event.date), "MMM d, yyyy h:mm a")}</span>
                    </div>
                    <p className="text-muted-foreground mt-1">{event.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <Badge className={cn(
                      event.status === "completed" && "bg-green-100 text-green-700",
                      event.status === "pending" && "bg-yellow-100 text-yellow-700",
                      "bg-gray-100 text-gray-700"
                    )}>
                      {event.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
    </CardContent>
  </Card>
</div>
  );
}