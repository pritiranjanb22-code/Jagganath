"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  Shield, FileText, Calendar, Clock, DollarSign, 
  Camera, Image, Download, Upload, Lock,
  CheckCircle, AlertCircle, Info
} from "lucide-react";
import { format } from "@/lib/utils";

export default function TermsPage() {
  const lastUpdated = "January 15, 2026";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The terms and conditions governing your use of our services.
          </p>
          <p className="text-sm text-muted-foreground mt-4">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>1. Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>By accessing and using the Studio website ("Website") and booking our photography services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you may not use our Services.</p>
              <p>We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to this page. Your continued use of the Services after any changes constitutes acceptance of the new Terms.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. Services Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Studio provides professional photography and videography services including but not limited to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Wedding and engagement photography</li>
                <li>Portrait and family photography</li>
                <li>Commercial and product photography</li>
                <li>Event photography and videography</li>
                <li>Digital image delivery and online galleries</li>
                <li>Print products (prints, albums, canvases, frames)</li>
                <li>Digital products (presets, LUTs, courses)</li>
                <li>Subscription and retainer services</li>
              </ul>
              <p>Specific services, deliverables, and timelines are detailed in your booking contract and package description.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Booking & Contracts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">3.1 Booking Process</h4>
              <p>Bookings are made through our Website. A booking is confirmed only upon receipt of the signed contract and deposit payment (typically 25% of the total fee).</p>
              
              <h4 className="font-semibold">3.2 Deposits</h4>
              <p>A non-refundable deposit (typically 25% of the total fee) is required to secure your booking date. The deposit covers pre-production planning, date reservation, and administrative costs.</p>
              
              <h4 className="font-semibold">3.3 Balance Payment</h4>
              <p>The remaining balance is due 30 days before the session date. Failure to pay the balance may result in cancellation of your booking and forfeiture of the deposit.</p>
              
              <h4 className="font-semibold">3.4 Contract</h4>
              <p>A legally binding contract is generated for each booking. By signing (electronically or physically), you agree to all terms outlined in the contract, including these Terms of Service.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Cancellation & Rescheduling</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">4.1 Cancellation by Client</h4>
              <ul className="list-disc list-inside space-y-2">
                <li>30+ days before event: Full refund (minus deposit)</li>
                <li>14-30 days before event: 50% refund of amount paid (minus deposit)</li>
                <li>Within 14 days of event: No refund</li>
              </ul>
              
              <h4 className="font-semibold">4.2 Rescheduling</h4>
              <ul className="list-disc list-inside space-y-2">
                <li>14+ days before event: One free reschedule</li>
                <li>Within 14 days: $100 rescheduling fee</li>
                <li>Subject to photographer availability</li>
              </ul>
              
              <h4 className="font-semibold">4.3 Cancellation by Studio</h4>
              <p>In the unlikely event we must cancel (photographer illness, emergency, equipment failure), we will provide a full refund including deposit, and assist in finding a replacement photographer if possible.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Copyright & Usage Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">5.1 Copyright Ownership</h4>
              <p>Studio retains all copyright and intellectual property rights to all images and videos created. You are granted a license for personal use as described below.</p>
              
              <h4 className="font-semibold">5.2 Personal Use License</h4>
              <p>You are granted a perpetual, non-exclusive, worldwide license to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Print images for personal use (up to 24x36 inches)</li>
                <li>Share on personal social media accounts</li>
                <li>Create personal photo albums and gifts</li>
                <li>Use as desktop/phone wallpapers</li>
              </ul>
              
              <h4 className="font-semibold">5.3 Commercial Use</h4>
              <p>Commercial use (advertising, marketing, merchandise, publication, resale) requires a separate written license agreement and additional fees. Unauthorized commercial use is prohibited.</p>
              
              <h4 className="font-semibold">5.4 Credit</h4>
              <p>When sharing images online, we appreciate credit: "Photo by Studio" or tagging @studio. Not required for personal use.</p>
              
              <h4 className="font-semibold">5.5 Raw Files</h4>
              <p>RAW files are not included in standard packages. They may be purchased separately and are provided "as-is" without editing. RAW files are not print-ready and require specialized software.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Delivery & Products</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">6.1 Digital Delivery</h4>
              <p>Images are delivered via secure online gallery with download links. Gallery access is 30 days (extendable). Download links expire after 7 days. We recommend downloading all files promptly.</p>
              
              <h4 className="font-semibold">6.2 Physical Products</h4>
              <p>Prints, albums, and physical products are produced by professional labs. Production time: 2-3 weeks. Shipping via insured carriers. We are not responsible for carrier delays once shipped.</p>
              
              <h4 className="font-semibold">6.3 Digital Products</h4>
              <p>Presets, LUTs, courses, and other digital products are delivered instantly upon payment. Digital products are non-refundable once downloaded. License is for personal use only.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Client Responsibilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>You agree to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Provide accurate information during booking</li>
                <li>Communicate timeline changes promptly</li>
                <li>Ensure venue permissions for photography</li>
                <li>Provide shot lists and special requests at least 2 weeks before</li>
                <li>Pay balances on time</li>
                <li>Review and approve galleries within the review period</li>
                <li>Not edit, filter, or alter delivered images without permission</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Limitation of Liability</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Studio's total liability for any claim arising from these Services shall not exceed the total amount paid by you for the specific Services giving rise to the claim.</p>
              <p>Studio is not liable for:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Indirect, incidental, or consequential damages</li>
                <li>Loss of data, images, or profits</li>
                <li>Venue restrictions or weather conditions</li>
                <li>Third-party vendor issues (venues, planners, etc.)</li>
                <li>Force majeure events (natural disasters, pandemics, government orders)</li>
              </ul>
              <p>In no event shall Studio be liable for more than the total fees paid for the specific Services.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Indemnification</CardTitle>
            </CardHeader>
            <CardContent>
              <p>You agree to indemnify, defend, and hold harmless Studio and its photographers from any claims, damages, losses, and expenses (including attorney fees) arising from your breach of these Terms, your use of the Services, or your violation of any third-party rights.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>10. Force Majeure</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Neither party is liable for failure to perform due to events beyond reasonable control: natural disasters, pandemics, war, terrorism, government actions, labor disputes, equipment failure, or internet outages. Affected obligations are suspended during the force majeure event.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>11. Dispute Resolution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Any disputes arising from these Terms shall be resolved as follows:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Good faith negotiation between parties</li>
                <li>Mediation by a neutral third party (costs shared equally)</li>
                <li>Binding arbitration in New York, NY under AAA rules</li>
              </ol>
              <p>These Terms are governed by the laws of the State of New York, without regard to conflict of law principles.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>11. General Provisions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Entire Agreement:</strong> These Terms constitute the entire agreement between you and Studio.</li>
                <li><strong>Severability:</strong> If any provision is found unenforceable, the remaining provisions remain in effect.</li>
                <li><strong>Waiver:</strong> Failure to enforce any right does not constitute a waiver.</li>
                <li><strong>Assignment:</strong> You may not assign these Terms without our written consent. We may assign freely.</li>
                <li><strong>Notices:</strong> Notices to you via email; notices to us via certified mail or email to legal@studio.com.</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>12. Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p>Questions about these Terms? Contact us:</p>
              <div className="space-y-2">
                <p><strong>Email:</strong> <a href="mailto:legal@studio.com" className="underline">legal@studio.com</a></p>
                <p><strong>Mailing Address:</strong> Studio, 123 Photography Lane, New York, NY 10001</p>
                <p><strong>Phone:</strong> +1 (555) 788-3467</p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">
              These Terms of Service were last updated on {lastUpdated}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}