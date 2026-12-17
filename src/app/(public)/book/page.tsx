"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  BookingStepper, 
  BOOKING_STEPS, 
  BookingStepId 
} from "@/components/booking/BookingStepper";
import { SessionTypeSelector } from "@/components/booking/SessionTypeSelector";
import { PackageSelector } from "@/components/booking/PackageSelector";
import { CalendarPicker } from "@/components/booking/CalendarPicker";
import { EventDetailsForm, EventDetailsData } from "@/components/booking/EventDetailsForm";
import { ContractViewer } from "@/components/booking/ContractViewer";
import { DepositPayment } from "@/components/booking/DepositPayment";
import { BookingConfirmation } from "@/components/booking/BookingConfirmation";
import { PhotographerPicker } from "@/components/booking/PhotographerPicker";
import { AddOnSelector } from "@/components/booking/AddOnSelector";
import { 
  SessionType, 
  SESSION_TYPES,
  PackageWithAddOns 
} from "@/lib/constants";
import { createBookingAction, confirmDepositAction } from "@/app/actions/booking";
import { auth } from "@/lib/auth";

interface BookingData {
  step: number;
  sessionType?: SessionType;
  packageId?: string;
  package?: PackageWithAddOns;
  addOns: Record<string, number>;
  photographerId?: string;
  eventDate?: Date;
  startTime?: string;
  endTime?: string;
  eventDetails?: EventDetailsData;
  contractSigned?: boolean;
  bookingId?: string;
  clientSecret?: string;
  confirmed?: boolean;
}

const initialBookingData: BookingData = {
  step: 1,
  addOns: {},
};

function BookPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [bookingData, setBookingData] = useState<BookingData>(initialBookingData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [packages, setPackages] = useState<PackageWithAddOns[]>([]);
  const [photographers, setPhotographers] = useState<any[]>([]);
  const [contractHtml, setContractHtml] = useState<string>("");
  const [depositAmount, setDepositAmount] = useState<number>(0);

  // Get step from URL or state
  const urlStep = searchParams.get("step");
  const initialStep = urlStep ? parseInt(urlStep) : 1;

  useEffect(() => {
    setBookingData(prev => ({ ...prev, step: initialStep }));
  }, [initialStep]);

  // Fetch packages when session type changes
  useEffect(() => {
    if (!bookingData.sessionType) return;
    
    async function fetchPackages() {
      try {
        const response = await fetch(`/api/packages?sessionType=${bookingData.sessionType}`);
        if (response.ok) {
          const data = await response.json();
          setPackages(data.packages || []);
        }
      } catch (error) {
        console.error("Failed to fetch packages:", error);
      }
    }
    fetchPackages();
  }, [bookingData.sessionType]);

  // Fetch photographers when package selected
  useEffect(() => {
    if (!bookingData.packageId) return;
    
    async function fetchPhotographers() {
      try {
        const response = await fetch(`/api/photographers?packageId=${bookingData.packageId}`);
        if (response.ok) {
          const data = await response.json();
          setPhotographers(data.photographers || []);
        }
      } catch (error) {
        console.error("Failed to fetch photographers:", error);
      }
    }
    fetchPhotographers();
  }, [bookingData.packageId]);

interface BookingData {
  step: number;
  sessionType?: SessionType;
  packageId?: string;
  package?: PackageWithAddOns;
  addOns: Record<string, number>;
  photographerId?: string;
  eventDate?: Date;
  startTime?: string;
  endTime?: string;
  eventDetails?: EventDetailsData;
  contractSigned?: boolean;
  bookingId?: string;
  clientSecret?: string;
  confirmed?: boolean;
}

  // Step validation
  const canProceed = () => {
    switch (bookingData.step) {
      case 1:
        return !!bookingData.sessionType;
      case 2:
        return !!bookingData.packageId;
      case 3:
        return !!bookingData.eventDate && !!bookingData.startTime;
      case 4:
        return !!bookingData.eventDetails?.fullName && !!bookingData.eventDetails?.email;
      case 5:
        return bookingData.contractSigned === true;
      case 6:
        return true; // Payment handles its own validation
      default:
        return false;
    }
  };

  const handleNext = async () => {
    if (!canProceed()) return;
    
    if (bookingData.step === 5 && !bookingData.contractSigned) {
      // Contract signing happens in component
      return;
    }
    
    if (bookingData.step === 6) {
      // Payment handled by Stripe
      return;
    }

    setBookingData(prev => ({ ...prev, step: prev.step + 1 }));
    router.push(`/book?step=${bookingData.step + 1}`);
  };

  const handleBack = () => {
    if (bookingData.step > 1) {
      setBookingData(prev => ({ ...prev, step: prev.step - 1 }));
      router.push(`/book?step=${bookingData.step - 1}`);
    }
  };

  const handleSessionTypeSelect = (type: SessionType) => {
    setBookingData(prev => ({ 
      ...prev, 
      sessionType: type, 
      step: 2,
      packageId: undefined,
      package: undefined,
      addOns: {},
      photographerId: undefined,
    }));
    router.push("/book?step=2");
  };

  const handlePackageSelect = (pkg: PackageWithAddOns) => {
    const basePrice = Number(pkg.basePrice);
    let addOnsTotal = 0;
    pkg.addOns?.forEach(addOn => {
      addOnsTotal += Number(addOn.price);
    });
    const totalAmount = basePrice + addOnsTotal;
    const depositType = pkg.depositType || "PERCENTAGE";
    const depositValue = Number(pkg.depositValue || 25);
    const depositAmount = depositType === "PERCENTAGE" 
      ? totalAmount * (depositValue / 100) 
      : depositValue;

    setBookingData(prev => ({ 
      ...prev, 
      packageId: pkg.id, 
      package: pkg,
      step: 3,
      photographerId: undefined,
    }));
    setDepositAmount(Math.round(depositAmount * 100)); // cents
    router.push("/book?step=3");
  };

  // Computed deposit amount for display
  const computedDepositAmount = bookingData.package 
    ? (() => {
        const basePrice = Number(bookingData.package.basePrice);
        let addOnsTotal = 0;
        bookingData.package.addOns?.forEach(addOn => {
          addOnsTotal += Number(addOn.price);
        });
        const totalAmount = basePrice + addOnsTotal;
        const depositType = bookingData.package.depositType || "PERCENTAGE";
        const depositValue = Number(bookingData.package.depositValue || 25);
        return depositType === "PERCENTAGE" 
          ? totalAmount * (depositValue / 100) 
          : depositValue;
      })()
    : 0;

  const handleAddOnToggle = (addOnId: string, quantity: number) => {
    setBookingData(prev => {
      const newAddOns = { ...prev.addOns };
      if (quantity > 0) {
        newAddOns[addOnId] = quantity;
      } else {
        delete newAddOns[addOnId];
      }
      return { ...prev, addOns: newAddOns };
    });
  };

  const handlePhotographerSelect = (photographerId: string) => {
    setBookingData(prev => ({ ...prev, photographerId }));
  };

  const handleAnyPhotographer = () => {
    setBookingData(prev => ({ ...prev, photographerId: undefined }));
  };

  const handleDateSelect = (date: Date) => {
    setBookingData(prev => ({ ...prev, eventDate: date, startTime: undefined, endTime: undefined }));
  };

  const handleTimeSelect = (time: string) => {
    // Calculate end time based on package duration
    const duration = bookingData.package?.durationMinutes || 60;
    const [hours, minutes] = time.split(":").map(Number);
    const startMinutes = hours * 60 + minutes;
    const endMinutes = startMinutes + duration;
    const endHours = Math.floor(endMinutes / 60);
    const endMins = endMinutes % 60;
    const endTime = `${endHours.toString().padStart(2, "0")}:${endMins.toString().padStart(2, "0")}`;
    
    setBookingData(prev => ({ 
      ...prev, 
      startTime: time, 
      endTime,
      step: 4,
    }));
    router.push("/book?step=4");
  };

  const handleEventDetailsChange = (data: EventDetailsData) => {
    setBookingData(prev => ({ ...prev, eventDetails: data }));
  };

  const handleContractSign = async (signatureData: string, signedBy: string) => {
    setLoading(true);
    try {
      // In real app, this would call a server action
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBookingData(prev => ({ 
        ...prev, 
        contractSigned: true,
        step: 6,
      }));
      router.push("/book?step=6");
    } catch (error) {
      setError("Failed to sign contract");
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    setLoading(true);
    try {
      const result = await confirmDepositAction(bookingData.bookingId!);
      if (result) {
        setBookingData(prev => ({ ...prev, confirmed: true }));
        router.push(`/book/confirmed/${bookingData.bookingId}`);
      }
    } catch (error) {
      setError("Payment confirmed but booking update failed");
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentError = (error: string) => {
    setError(error);
  };

  // Generate contract HTML (in real app, this comes from server)
  useEffect(() => {
    if (bookingData.package && bookingData.eventDetails) {
      setContractHtml(generateContractHtml(bookingData));
    }
  }, [bookingData.package, bookingData.eventDetails]);

  // Render current step
  const renderStep = () => {
    switch (bookingData.step) {
      case 1:
        return (
          <SessionTypeSelector
            selectedType={bookingData.sessionType}
            onSelect={handleSessionTypeSelect}
          />
        );
      case 2:
        return (
          <PackageSelector
            packages={packages}
            selectedPackage={bookingData.package}
            onSelect={handlePackageSelect}
            onAddOnToggle={handleAddOnToggle}
            selectedAddOns={bookingData.addOns}
          />
        );
      case 3:
        return (
          <div className="space-y-6">
            <PhotographerPicker
              photographers={photographers}
              selectedPhotographerId={bookingData.photographerId}
              onSelect={handlePhotographerSelect}
              onAnyAvailable={handleAnyPhotographer}
            />
            {photographers.length > 0 && (
              <CalendarPicker
                photographerId={bookingData.photographerId || photographers[0]?.id}
                durationMinutes={bookingData.package?.durationMinutes || 60}
                selectedDate={bookingData.eventDate}
                selectedTime={bookingData.startTime}
                onDateSelect={handleDateSelect}
                onTimeSelect={handleTimeSelect}
              />
            )}
            {photographers.length === 0 && !bookingData.photographerId && (
              <CalendarPicker
                durationMinutes={bookingData.package?.durationMinutes || 60}
                selectedDate={bookingData.eventDate}
                selectedTime={bookingData.startTime}
                onDateSelect={handleDateSelect}
                onTimeSelect={handleTimeSelect}
              />
            )}
          </div>
        );
      case 4:
        return (
          <EventDetailsForm
            initialData={bookingData.eventDetails}
            onChange={handleEventDetailsChange}
            sessionType={bookingData.sessionType}
          />
        );
      case 5:
        return (
          <ContractViewer
            contractHtml={contractHtml}
            contractTitle={`${bookingData.sessionType} Photography Contract`}
            bookingNumber={bookingData.bookingId || "PENDING"}
            clientName={bookingData.eventDetails?.fullName || ""}
            onSign={handleContractSign}
            disabled={loading}
          />
        );
      case 6:
        return (
          <DepositPayment
            clientSecret={bookingData.clientSecret || ""}
            amount={depositAmount}
            bookingNumber={bookingData.bookingId || ""}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
            onBack={handleBack}
            disabled={loading}
          />
        );
      default:
        return null;
    }
  };

  if (bookingData.confirmed) {
    return (
      <BookingConfirmation
        booking={{
          id: bookingData.bookingId!,
          bookingNumber: bookingData.bookingId!,
          eventDate: bookingData.eventDate!,
          startTime: bookingData.startTime!,
          endTime: bookingData.endTime!,
          timezone: "UTC",
          location: bookingData.eventDetails?.venueAddress || "",
          venueName: bookingData.eventDetails?.eventName,
          sessionType: bookingData.sessionType!,
          packageName: bookingData.package?.name || "",
          photographerName: photographers.find(p => p.id === bookingData.photographerId)?.user?.name,
          depositAmount: depositAmount / 100,
          balanceDue: (Number(bookingData.package?.basePrice || 0) + Object.entries(bookingData.addOns).reduce((sum, [id, qty]) => {
            const addOn = bookingData.package?.addOns?.find(a => a.id === id);
            return sum + (addOn ? Number(addOn.price) * qty : 0);
          }, 0)) - depositAmount / 100,
          clientName: bookingData.eventDetails?.fullName || "",
          clientEmail: bookingData.eventDetails?.email || "",
        }}
        onViewPortal={() => router.push("/client")}
        onDownloadPDF={() => {}}
        onShare={() => {}}
        onContactPhotographer={() => {}}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Progress Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <BookingStepper 
            currentStep={BOOKING_STEPS[bookingData.step - 1]?.id || "session"}
            completedSteps={BOOKING_STEPS.slice(0, bookingData.step - 1).map(s => s.id)}
          />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Step {bookingData.step} of 6: {BOOKING_STEPS[bookingData.step - 1]?.label}</CardTitle>
          </CardHeader>
          <CardContent>
            {renderStep()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handleBack}
            disabled={bookingData.step === 1 || loading}
          >
            ← Back
          </Button>
          
          {bookingData.step < 6 && (
            <Button 
              onClick={handleNext}
              disabled={!canProceed() || loading}
              className="ml-auto"
            >
              Next →
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
export default function BookPageWrapper() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BookPageContent />
    </Suspense>
  );
}


function generateContractHtml(data: BookingData): string {
  const pkg = data.package;
  const details = data.eventDetails;
  
  // Compute deposit amount from package
  const computedDepositAmount = pkg 
    ? (() => {
        const basePrice = Number(pkg.basePrice);
        let addOnsTotal = 0;
        pkg.addOns?.forEach(addOn => {
          addOnsTotal += Number(addOn.price);
        });
        const totalAmount = basePrice + addOnsTotal;
        const depositType = pkg.depositType || "PERCENTAGE";
        const depositValue = Number(pkg.depositValue || 25);
        return depositType === "PERCENTAGE" 
          ? totalAmount * (depositValue / 100) 
          : depositValue;
      })()
    : 0;
  
  return `
    <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #1a1a1a;">
      <h1 style="text-align: center; margin-bottom: 0.5rem;">${data.sessionType} Photography Contract</h1>
      <p style="text-align: center; color: #666;">Booking #${data.bookingId || "PENDING"}</p>
      
      <h2>1. Parties</h2>
      <p>This agreement is between <strong>Studio</strong> ("Photographer") and <strong>${details?.fullName || "Client"}</strong> ("Client").</p>
      
      <h2>2. Session Details</h2>
      <ul>
        <li><strong>Date:</strong> ${data.eventDate ? new Date(data.eventDate).toLocaleDateString() : "TBD"}</li>
        <li><strong>Time:</strong> ${data.startTime || "TBD"} - ${data.endTime || "TBD"}</li>
        <li><strong>Location:</strong> ${details?.venueAddress || "TBD"}</li>
        <li><strong>Session Type:</strong> ${data.sessionType}</li>
        <li><strong>Package:</strong> ${pkg?.name || "TBD"}</li>
      </ul>
      
      <h2>3. Fees & Payment</h2>
      <ul>
        <li><strong>Total Fee:</strong> $${Number(pkg?.basePrice || 0).toLocaleString()}</li>
        <li><strong>Deposit (25%):</strong> $${(computedDepositAmount / 100).toFixed(2)} - PAID</li>
        <li><strong>Balance Due:</strong> $${(Number(pkg?.basePrice || 0) - computedDepositAmount / 100).toLocaleString()} - Due 30 days before session</li>
      </ul>
      
      <h2>4. Cancellation Policy</h2>
      <p>Full refund if cancelled 30+ days before event. 50% refund 14-30 days. No refund within 14 days.</p>
      
      <h2>5. Copyright & Usage</h2>
      <p>Photographer retains copyright. Client receives personal use license. Commercial use requires separate agreement.</p>
      
      <h2>6. Liability</h2>
      <p>Photographer's liability limited to amount paid. Force majeure events may require rescheduling.</p>
      
      <div style="margin-top: 3rem; padding-top: 1rem; border-top: 1px solid #ddd;">
        <p><strong>Client Signature:</strong> _________________________ <strong>Date:</strong> _______________</p>
        <p><strong>Photographer Signature:</strong> _________________________ <strong>Date:</strong> _______________</p>
      </div>
    </div>
  `;
}