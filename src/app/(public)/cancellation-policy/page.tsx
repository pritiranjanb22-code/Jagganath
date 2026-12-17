import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cancellation Policy | Studio 2.0",
  description: "Studio 2.0 cancellation and refund policy for photography sessions.",
};

export default function CancellationPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-16 max-w-3xl">
        <Link href="/" className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8")}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5"></path>
            <path d="M12 19l-7-7 7-7"></path>
          </svg>
          Back to Home
        </Link>

        <article className="prose prose-lg max-w-none">
          <h1>Cancellation Policy</h1>
          <p className="lead">Last updated: December 2025</p>

          <h2>Booking Deposits</h2>
          <p>A 25% non-refundable deposit is required to secure all bookings. This deposit is applied toward your final balance.</p>

          <h2>Cancellation by Client</h2>
          <ul>
            <li><strong>More than 60 days before event:</strong> Full refund minus deposit</li>
            <li><strong>30-60 days before event:</strong> 50% refund of total package price (minus deposit)</li>
            <li><strong>14-30 days before event:</strong> 25% refund of total package price (minus deposit)</li>
            <li><strong>Less than 14 days before event:</strong> No refund</li>
          </ul>

          <h2>Rescheduling</h2>
          <p>We understand that plans change. One complimentary reschedule is permitted if requested more than 30 days before the event date, subject to photographer availability. Additional reschedules may incur a $150 fee.</p>

          <h2>Cancellation by Studio</h2>
          <p>In the unlikely event we must cancel your booking due to unforeseen circumstances (illness, emergency, equipment failure), we will:</p>
          <ul>
            <li>Provide a full refund including deposit</li>
            <li>Assist in finding a replacement photographer of equal or greater skill</li>
            <li>Offer a 20% discount on a future booking</li>
          </ul>

          <h2>Force Majeure</h2>
          <p>Neither party is liable for failure to perform due to circumstances beyond reasonable control (natural disasters, government restrictions, pandemics, etc.). In such cases, we will work with you to reschedule at no additional cost.</p>

          <h2>Refund Processing</h2>
          <p>Approved refunds are processed within 7-10 business days and returned to the original payment method.</p>

          <h2>Contact</h2>
          <p>Questions about this policy? <a href="mailto:hello@studio.com" className="underline">Contact us</a> or <a href="/contact" className="underline">visit our contact page</a>.</p>

          <div className="mt-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5"></path>
                <path d="M12 19l-7-7 7-7"></path>
              </svg>
              Back to Home
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}