"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Check, CreditCard, Lock, Shield, AlertCircle, CheckCircle } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface DepositPaymentProps {
  clientSecret: string;
  amount: number;
  currency?: string;
  bookingNumber: string;
  onSuccess: (paymentIntentId: string) => void;
  onError: (error: string) => void;
  onBack: () => void;
  disabled?: boolean;
  className?: string;
}

function PaymentForm({ 
  clientSecret, 
  amount, 
  currency = "usd",
  bookingNumber,
  onSuccess, 
  onError,
  onBack,
  disabled 
}: DepositPaymentProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    
    setProcessing(true);
    setError(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/book/confirmed",
      },
    }) as { error?: any; paymentIntent?: any };

    if (error) {
      setError(error.message || "Payment failed");
      onError(error.message || "Payment failed");
      setProcessing(false);
    } else if (paymentIntent?.status === "succeeded") {
      onSuccess(paymentIntent.id);
    } else if (paymentIntent?.status === "requires_action") {
      // Handle 3D Secure etc.
      setError("Additional authentication required");
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Payment Element */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div id="card-element" className="p-4 border rounded-lg bg-background" />
            
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Security Badges */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Lock className="h-4 w-4" />
          <span>SSL Encrypted</span>
        </div>
        <div className="flex items-center gap-1">
          <Shield className="h-4 w-4" />
          <span>PCI Compliant</span>
        </div>
        <div className="flex items-center gap-1">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <span>Secure Checkout</span>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={processing || disabled || !stripe}
      >
        {processing ? (
          <>
            <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Processing...
          </>
        ) : (
          <>
            Pay ${(amount / 100).toFixed(2)} ${currency.toUpperCase()}
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        By paying, you agree to our <a href="/terms" className="underline">Terms of Service</a> and <a href="/cancellation-policy" className="underline">Cancellation Policy</a>
      </p>
    </form>
  );
}

export function DepositPayment({ 
  clientSecret, 
  amount, 
  currency = "usd",
  bookingNumber,
  onSuccess, 
  onError, 
  onBack,
  disabled,
  className 
}: DepositPaymentProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {/* Payment Summary */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span>Deposit Due</span>
            <span className="font-semibold text-lg">${(amount / 100).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground text-sm">
            <span>Booking #{bookingNumber}</span>
            <span>Deposit (25% of total)</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg">
            <span className="font-semibold">Total</span>
            <span className="font-bold text-primary">${(amount / 100).toFixed(2)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Payment Form */}
      <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "stripe" } }}>
        <PaymentForm
          clientSecret={clientSecret}
          amount={amount}
          currency={currency}
          bookingNumber={bookingNumber}
          onSuccess={onSuccess}
          onError={onError}
          onBack={onBack}
          disabled={disabled}
        />
      </Elements>

      {/* Back Button */}
      <Button variant="outline" onClick={onBack} disabled={disabled} className="w-full">
        ← Back to Contract
      </Button>
    </div>
  );
}