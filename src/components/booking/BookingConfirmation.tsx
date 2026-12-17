"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Calendar, MapPin, User, Package, CreditCard, Download, Share2, Mail, Phone, ArrowRight } from "lucide-react";
import { format } from "@/lib/utils";

interface BookingConfirmationProps {
  booking: {
    id: string;
    bookingNumber: string;
    eventDate: Date | string;
    startTime: string;
    endTime: string;
    timezone: string;
    location: string;
    venueName?: string;
    venueAddress?: string;
    sessionType: string;
    packageName: string;
    photographerName?: string;
    depositAmount: number;
    balanceDue: number;
    clientName: string;
    clientEmail: string;
  };
  onViewPortal: () => void;
  onDownloadPDF: () => void;
  onShare: () => void;
  onContactPhotographer: () => void;
  className?: string;
}

export function BookingConfirmation({ 
  booking, 
  onViewPortal, 
  onDownloadPDF, 
  onShare,
  onContactPhotographer,
  className 
}: BookingConfirmationProps) {
  const eventDate = new Date(booking.eventDate);
  const isPast = eventDate < new Date();

  return (
    <div className={cn("space-y-6 max-w-3xl mx-auto", className)}>
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Your Session is Booked!</h1>
          <p className="text-muted-foreground mt-1">Booking #{booking.bookingNumber}</p>
        </div>
      </div>

      {/* Booking Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Session Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Date & Time</p>
                <p className="font-medium">
                  {format(eventDate, "EEEE, MMMM d, yyyy")}<br />
                  {booking.startTime} - {booking.endTime} ({booking.timezone})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">
                  {booking.venueName || booking.location}
                  {booking.venueAddress && `, ${booking.venueAddress}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <User className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Photographer</p>
                <p className="font-medium">{booking.photographerName || "To be assigned"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Package className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Package</p>
                <p className="font-medium">{booking.packageName} ({booking.sessionType})</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Summary */}
          <div className="space-y-2">
            <h4 className="font-medium">Payment Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Deposit Paid</span>
                <span className="font-medium text-green-600">${Number(booking.depositAmount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Balance Due</span>
                <span className="font-medium ${booking.balanceDue > 0 ? 'text-amber-600' : 'text-green-600'}">
                  ${Number(booking.balanceDue).toFixed(2)}
                </span>
              </div>
            </div>
            {booking.balanceDue > 0 && (
              <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                Balance due 30 days before your session. We'll send a reminder!
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowRight className="h-5 w-5" />
            What Happens Next
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
              <div>
                <p className="font-medium">Check your email</p>
                <p className="text-sm text-muted-foreground">Confirmation, contract copy, and receipt sent to {booking.clientEmail}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
              <div>
                <p className="font-medium">Add to your calendar</p>
                <p className="text-sm text-muted-foreground">Sync with Google, Outlook, or Apple Calendar</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
              <div>
                <p className="font-medium">Complete your questionnaire</p>
                <p className="text-sm text-muted-foreground">Help us prepare for your session</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
              <div>
                <p className="font-medium">Access your client portal</p>
                <p className="text-sm text-muted-foreground">View timeline, upload photos, communicate with your photographer</p>
              </div>
            </li>
          </ol>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Button 
              variant="default" 
              className="gap-2" 
              onClick={onViewPortal}
              size="lg"
            >
              <ArrowRight className="h-4 w-4" />
              Go to Portal
            </Button>
            <Button 
              variant="outline" 
              className="gap-2" 
              onClick={onDownloadPDF}
              size="lg"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
            <Button 
              variant="outline" 
              className="gap-2" 
              onClick={onShare}
              size="lg"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button 
              variant="outline" 
              className="gap-2" 
              onClick={onContactPhotographer}
              size="lg"
            >
              <Mail className="h-4 w-4" />
              Contact Photographer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Calendar Links */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <h3 className="font-medium mb-4">Add to Calendar</h3>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" onClick={() => addToCalendar("google")}>
              Google Calendar
            </Button>
            <Button variant="outline" size="sm" onClick={() => addToCalendar("outlook")}>
              Outlook
            </Button>
            <Button variant="outline" size="sm" onClick={() => addToCalendar("apple")}>
              Apple Calendar
            </Button>
            <Button variant="outline" size="sm" onClick={() => addToCalendar("ics")}>
              Download .ics
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Support Info */}
      <div className="text-center text-sm text-muted-foreground space-y-2">
        <p>Questions? We're here to help.</p>
        <div className="flex items-center justify-center gap-4">
          <a href="mailto:hello@studio.com" className="flex items-center gap-1 hover:text-foreground">
            <Mail className="h-4 w-4" />
            hello@studio.com
          </a>
          <a href="tel:+1555STUDIO" className="flex items-center gap-1 hover:text-foreground">
            <Phone className="h-4 w-4" />
            (555) 788-3467
          </a>
        </div>
      </div>
    </div>
  );
}

function addToCalendar(provider: "google" | "outlook" | "apple" | "ics") {
  // This would generate the appropriate calendar URL or ICS file
  // For now, just show a toast or redirect
  console.log(`Add to ${provider} calendar`);
}

// Need to import Input
import { Input } from "@/components/ui/input";