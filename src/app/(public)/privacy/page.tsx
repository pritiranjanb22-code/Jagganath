"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  Shield, User, Mail, Database, Lock, 
  Eye, Edit, Trash2, Download, Globe,
  ShieldCheck, AlertCircle, Info
} from "lucide-react";
import { format } from "@/lib/utils";

export default function PrivacyPage() {
  const lastUpdated = "January 15, 2026";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            How we collect, use, and protect your personal information.
          </p>
          <p className="text-sm text-muted-foreground mt-4">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>1. Information We Collect</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We collect information you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Contact Information:</strong> Name, email address, phone number, mailing address</li>
                <li><strong>Booking Information:</strong> Event dates, locations, guest counts, special requests</li>
                <li><strong>Payment Information:</strong> Processed securely through Stripe (we don't store full card details)</li>
                <li><strong>Communications:</strong> Messages, emails, and other correspondence with our team</li>
                <li><strong>Technical Data:</strong> IP address, browser type, device information, usage analytics</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>2. How We Use Your Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="list-disc list-inside space-y-2">
                <li>To provide, maintain, and improve our photography services</li>
                <li>To process bookings, contracts, and payments</li>
                <li>To communicate with you about your sessions, galleries, and orders</li>
                <li>To send marketing communications (with your consent)</li>
                <li>To improve our website, services, and customer experience</li>
                <li>To comply with legal obligations and protect our rights</li>
                <li>For analytics and business intelligence</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>3. Information Sharing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We do not sell your personal information. We may share information with:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Service Providers:</strong> Payment processors (Stripe), email services (Resend), cloud storage, calendar services</li>
                <li><strong>Photographers:</strong> Your assigned photographer receives relevant booking details</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
              <p>All third-party processors are bound by confidentiality agreements and data protection agreements.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>4. Data Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We implement appropriate technical and organizational measures to protect your data:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
                <li>Regular security audits and penetration testing</li>
                <li>Access controls and role-based permissions</li>
                <li>Regular staff security training</li>
                <li>Incident response plan for data breaches</li>
              </ul>
              <p>While we strive to protect your data, no method of transmission over the Internet or electronic storage is 100% secure.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>5. Your Rights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Depending on your location, you may have the following rights:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Rectification:</strong> Correct inaccurate or incomplete data</li>
                <li><strong>Erasure:</strong> Request deletion of your data (subject to legal obligations)</li>
                <li><strong>Restriction:</strong> Limit processing of your data</li>
                <li><strong>Portability:</strong> Receive your data in a structured, commonly used format</li>
                <li><strong>Objection:</strong> Object to processing for marketing or legitimate interests</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent for marketing communications at any time</li>
              </ul>
              <p>To exercise these rights, contact us at privacy@studio.com</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>6. Data Retention</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We retain your data for as long as necessary to fulfill the purposes outlined in this policy:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Booking and contract records: 7 years after project completion</li>
                <li>Payment records: 7 years for tax and legal compliance</li>
                <li>Gallery images: 30 days after delivery (extendable upon request)</li>
                <li>Marketing communications: Until you unsubscribe</li>
                <li>Website analytics: 26 months (Google Analytics default)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>7. Cookies & Tracking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We use cookies and similar technologies to:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Essential cookies: Required for website functionality (session, authentication)</li>
                <li>Analytics cookies: Google Analytics for website usage insights</li>
                <li>Marketing cookies: For personalized advertising (with consent)</li>
                <li>Preference cookies: Remember your settings and preferences</li>
              </ul>
              <p>You can manage cookie preferences through your browser settings or our cookie banner.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>8. Third-Party Services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We integrate with the following third-party services:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Stripe:</strong> Payment processing (see <a href="https://stripe.com/privacy" className="underline" target="_blank" rel="noopener">Stripe Privacy Policy</a>)</li>
                <li><strong>Resend:</strong> Email delivery (see <a href="https://resend.com/privacy" className="underline" target="_blank" rel="noopener">Resend Privacy Policy</a>)</li>
                <li><strong>Google Analytics:</strong> Website analytics (see <a href="https://policies.google.com/privacy" className="underline" target="_blank" rel="noopener">Google Privacy Policy</a>)</li>
                <li><strong>Cal.com:</strong> Calendar scheduling (see <a href="https://cal.com/privacy" className="underline" target="_blank" rel="noopener">Cal.com Privacy Policy</a>)</li>
                <li><strong>UploadThing:</strong> File uploads (see <a href="https://uploadthing.com/privacy" className="underline" target="_blank" rel="noopener">UploadThing Privacy Policy</a>)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>9. Children's Privacy</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Our services are not directed to children under 16. We do not knowingly collect personal information from children under 16. If you believe we have collected information from a child under 16, please contact us immediately.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>10. International Transfers</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Your data may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place, including Standard Contractual Clauses (SCCs) and adequacy decisions where applicable.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>11. Changes to This Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. For significant changes, we may also notify you via email.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>12. Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>
              <div className="space-y-2">
                <p><strong>Email:</strong> <a href="mailto:privacy@studio.com" className="underline">privacy@studio.com</a></p>
                <p><strong>Mailing Address:</strong> Studio, 123 Photography Lane, New York, NY 10001</p>
                <p><strong>Phone:</strong> +1 (555) 788-3467</p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">
              This Privacy Policy was last updated on {lastUpdated}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}