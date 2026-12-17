"use client";

import { cn } from "@/lib/utils";
import { Check, ChevronRight } from "lucide-react";

export const BOOKING_STEPS = [
  { id: "session", label: "Session Type", href: "/book?step=1" },
  { id: "package", label: "Package", href: "/book?step=2" },
  { id: "datetime", label: "Date & Time", href: "/book?step=3" },
  { id: "details", label: "Details", href: "/book?step=4" },
  { id: "contract", label: "Contract", href: "/book?step=5" },
  { id: "payment", label: "Payment", href: "/book?step=6" },
] as const;

export type BookingStepId = (typeof BOOKING_STEPS)[number]["id"];

interface BookingStepperProps {
  currentStep: BookingStepId;
  completedSteps?: BookingStepId[];
  className?: string;
}

export function BookingStepper({ 
  currentStep, 
  completedSteps = [], 
  className 
}: BookingStepperProps) {
  const currentIndex = BOOKING_STEPS.findIndex(s => s.id === currentStep);
  
  return (
    <nav className={cn("w-full", className)} aria-label="Booking progress">
      <ol className="flex items-center" role="list">
        {BOOKING_STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id) || index < currentIndex;
          const isCurrent = step.id === currentStep;
          const isFuture = index > currentIndex && !isCompleted;
          
          return (
            <li key={step.id} className="flex items-center flex-1">
              <div className="flex items-center">
                <button
                  type="button"
                  className={cn(
                    "relative flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all",
                    isCompleted 
                      ? "bg-green-500 text-white" 
                      : isCurrent 
                        ? "bg-primary text-primary-foreground ring-2 ring-ring ring-offset-2" 
                        : "bg-muted text-muted-foreground"
                  )}
                  disabled={isFuture}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={`${isCompleted ? "Completed" : isCurrent ? "Current" : "Upcoming"}: ${step.label}`}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </button>
                
                <span className={cn(
                  "ml-2 hidden sm:block text-sm font-medium",
                  isCurrent ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.label}
                </span>
              </div>
              
              {index < BOOKING_STEPS.length - 1 && (
                <div className={cn(
                  "flex-1 h-0.5 mx-2",
                  isCompleted || (isCurrent && index < currentIndex) 
                    ? "bg-green-500" 
                    : "bg-border"
                )}>
                  <ChevronRight className="h-4 w-4 text-muted-foreground -ml-2" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      
      {/* Mobile step indicator */}
      <div className="mt-4 flex items-center justify-center gap-2 sm:hidden" role="status" aria-live="polite">
        {BOOKING_STEPS.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id) || index < currentIndex;
          const isCurrent = step.id === currentStep;
          return (
            <span
              key={step.id}
              className={cn(
                "px-2 py-1 text-xs rounded-full",
                isCompleted ? "bg-green-100 text-green-700" :
                isCurrent ? "bg-primary text-primary-foreground" :
                "bg-muted text-muted-foreground"
              )}
            >
              {index + 1}
            </span>
          );
        })}
      </div>
    </nav>
  );
}