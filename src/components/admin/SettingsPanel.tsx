"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Building, Mail, Phone, Globe, Clock, DollarSign, 
  Shield, Bell, Palette, Image, Zap, ShieldCheck,
  Database, Lock, Key, Wrench, Save, Loader2, Calendar, ShoppingBag, BarChart, AlertCircle
} from "lucide-react";

interface SettingsPanelProps {
  className?: string;
}

export function SettingsPanel({ className }: SettingsPanelProps) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-muted-foreground">Manage your studio configuration</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {saved && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <AlertDescription>Settings saved successfully!</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="studio" className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="studio"><Building className="h-4 w-4 mr-2" /> Studio</TabsTrigger>
          <TabsTrigger value="booking"><Calendar className="h-4 w-4 mr-2" /> Booking</TabsTrigger>
          <TabsTrigger value="shop"><ShoppingBag className="h-4 w-4 mr-2" /> Shop</TabsTrigger>
          <TabsTrigger value="email"><Mail className="h-4 w-4 mr-2" /> Email</TabsTrigger>
          <TabsTrigger value="integrations"><Zap className="h-4 w-4 mr-2" /> Integrations</TabsTrigger>
          <TabsTrigger value="security"><Shield className="h-4 w-4 mr-2" /> Security</TabsTrigger>
          <TabsTrigger value="advanced"><Wrench className="h-4 w-4 mr-2" /> Advanced</TabsTrigger>
        </TabsList>

        {/* Studio Settings */}
        <TabsContent value="studio" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Building className="h-5 w-5" /> Studio Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="studioName">Studio Name *</Label>
                  <Input id="studioName" defaultValue="Studio 2.0" placeholder="Studio 2.0" />
                </div>
                <div>
                  <Label htmlFor="studioTagline">Tagline</Label>
                  <Input id="studioTagline" defaultValue="Studio 2.0" placeholder="Tagline" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="studioEmail">Contact Email *</Label>
                  <Input id="studioEmail" type="email" defaultValue="hello@studio.com" placeholder="hello@studio.com" />
                </div>
                <div>
                  <Label htmlFor="studioPhone">Phone Number</Label>
                  <Input id="studioPhone" defaultValue="+1-555-STUDIO" placeholder="+1-555-STUDIO" />
                </div>
              </div>
              <div>
                <Label htmlFor="studioAddress">Studio Address</Label>
                <Textarea id="studioAddress" defaultValue="123 Photography Lane, New York, NY 10001" rows={3} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5" /> Localization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Select defaultValue="America/New_York">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                    <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                    <SelectItem value="Europe/London">London (GMT)</SelectItem>
                    <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                    <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
                    <SelectItem value="Australia/Sydney">Sydney (AEST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select defaultValue="USD">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="CAD">CAD (C$)</SelectItem>
                    <SelectItem value="AUD">AUD (A$)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dateFormat">Date Format</Label>
                <Select defaultValue="MM/DD/YYYY">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5" /> Branding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <Input id="primaryColor" type="color" defaultValue="#1a1a2e" />
                </div>
                <div>
                  <Label htmlFor="fontFamily">Font Family</Label>
                  <Select defaultValue="inter">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inter">Inter</SelectItem>
                      <SelectItem value="playfair">Playfair Display</SelectItem>
                      <SelectItem value="merriweather">Merriweather</SelectItem>
                      <SelectItem value="poppins">Poppins</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="logo">Logo</Label>
                <Input id="logo" type="file" accept="image/*" />
              </div>
              <div>
                <Label htmlFor="favicon">Favicon</Label>
                <Input id="favicon" type="file" accept="image/*" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Booking Settings */}
        <TabsContent value="booking" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Booking Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Booking Enabled</Label>
                    <p className="text-sm text-muted-foreground">Allow clients to book sessions online</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Deposit Required</Label>
                    <p className="text-sm text-muted-foreground">Require deposit to confirm bookings</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="defaultDepositPct">Default Deposit %</Label>
                  <Input id="defaultDepositPct" type="number" defaultValue="25" min="0" max="100" />
                </div>
                <div>
                  <Label htmlFor="minBookingNotice">Min Booking Notice (hours)</Label>
                  <Input id="minBookingNotice" type="number" defaultValue="24" min="0" />
                </div>
                <div>
                  <Label htmlFor="maxBookingWindow">Max Booking Window (days)</Label>
                  <Input id="maxBookingWindow" type="number" defaultValue="365" min="1" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Policies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="cancellationPolicy">Cancellation Policy</Label>
                <Textarea 
                  id="cancellationPolicy" 
                  defaultValue="Full refund if cancelled 30+ days before event. 50% refund 14-30 days. No refund within 14 days." 
                  rows={4} 
                />
              </div>
              <div>
                <Label htmlFor="reschedulePolicy">Reschedule Policy</Label>
                <Textarea 
                  id="reschedulePolicy" 
                  defaultValue="One free reschedule if requested 14+ days before. $100 fee within 14 days." 
                  rows={3} 
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Watermark Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="watermarkText">Watermark Text</Label>
                  <Input id="watermarkText" defaultValue="Studio Photography" />
                </div>
                <div>
                  <Label htmlFor="watermarkOpacity">Opacity (%)</Label>
                  <Input id="watermarkOpacity" type="number" defaultValue="30" min="0" max="100" />
                </div>
              </div>
              <div>
                <Label>Position</Label>
                <Select defaultValue="center">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="top-left">Top Left</SelectItem>
                    <SelectItem value="top-right">Top Right</SelectItem>
                    <SelectItem value="bottom-left">Bottom Left</SelectItem>
                    <SelectItem value="bottom-right">Bottom Right</SelectItem>
                    <SelectItem value="center">Center</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Gallery Defaults</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="galleryExpiry">Default Expiry (days)</Label>
                <Input id="galleryExpiry" type="number" defaultValue="30" min="1" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Download Enabled by Default</Label>
                  <p className="text-sm text-muted-foreground">Allow clients to download images</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Original Files Download</Label>
                  <p className="text-sm text-muted-foreground">Allow download of original resolution files</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Shop Settings */}
        <TabsContent value="shop" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShoppingBag className="h-5 w-5" /> Shop Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Shop Enabled</Label>
                  <p className="text-sm text-muted-foreground">Enable the online shop</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="taxIncluded">Tax Included in Prices</Label>
                  <Switch id="taxIncluded" />
                </div>
                <div>
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input id="taxRate" type="number" step="0.01" defaultValue="8" min="0" max="100" />
                </div>
                <div>
                  <Label htmlFor="freeShippingThreshold">Free Shipping Threshold</Label>
                  <Input id="freeShippingThreshold" type="number" defaultValue="100" min="0" placeholder="0 for no free shipping" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5" /> Fulfillment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Printful Integration</Label>
                  <p className="text-sm text-muted-foreground">Auto-send print orders to Printful</p>
                </div>
                <Switch />
              </div>
              <div>
                <Label htmlFor="printfulApiKey">Printful API Key</Label>
                <Input id="printfulApiKey" type="password" placeholder="Enter API key" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Settings */}
        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5" /> Email Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="emailFrom">From Address</Label>
                  <Input id="emailFrom" defaultValue="Studio <hello@studio.com>" />
                </div>
                <div>
                  <Label htmlFor="emailReplyTo">Reply-To Address</Label>
                  <Input id="emailReplyTo" defaultValue="support@studio.com" />
                </div>
              </div>
              <div>
                <Label htmlFor="resendApiKey">Resend API Key</Label>
                <Input id="resendApiKey" type="password" placeholder="re_..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Email Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Manage transactional email templates. Each template uses &#123;&#123;variable&#125;&#125; placeholders.</p>
              <div className="space-y-3">
                {[
                  "booking-confirmation",
                  "deposit-received",
                  "booking-reminder-48h",
                  "booking-reminder-24h",
                  "gallery-ready",
                  "gallery-expiring-7d",
                  "gallery-expiring-1d",
                  "delivery-complete",
                  "contract-sent",
                  "contract-signed",
                  "invoice-sent",
                  "invoice-overdue",
                  "payment-failed",
                  "review-request",
                  "welcome",
                ].map((template) => (
                  <div key={template} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-mono text-sm">{template}</span>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5" /> Stripe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="stripeSecretKey">Secret Key</Label>
                <Input id="stripeSecretKey" type="password" placeholder="sk_live_..." />
              </div>
              <div>
                <Label htmlFor="stripePublishableKey">Publishable Key</Label>
                <Input id="stripePublishableKey" type="password" placeholder="pk_live_..." />
              </div>
              <div>
                <Label htmlFor="stripeWebhookSecret">Webhook Secret</Label>
                <Input id="stripeWebhookSecret" type="password" placeholder="whsec_..." />
              </div>
              <div>
                <Label htmlFor="stripeConnectClientId">Connect Client ID</Label>
                <Input id="stripeConnectClientId" placeholder="ca_..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Cal.com</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="calComApiKey">API Key</Label>
                <Input id="calComApiKey" type="password" placeholder="cal_..." />
              </div>
              <div>
                <Label htmlFor="calComWebhookSecret">Webhook Secret</Label>
                <Input id="calComWebhookSecret" type="password" placeholder="..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5" /> UploadThing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="uploadthingSecret">Secret</Label>
                <Input id="uploadthingSecret" type="password" placeholder="sk_live_..." />
              </div>
              <div>
                <Label htmlFor="uploadthingAppId">App ID</Label>
                <Input id="uploadthingAppId" placeholder="..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Video className="h-5 w-5" /> Mux (Video)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="muxTokenId">Token ID</Label>
                <Input id="muxTokenId" placeholder="..." />
              </div>
              <div>
                <Label htmlFor="muxTokenSecret">Token Secret</Label>
                <Input id="muxTokenSecret" type="password" placeholder="..." />
              </div>
              <div>
                <Label htmlFor="muxWebhookSecret">Webhook Secret</Label>
                <Input id="muxWebhookSecret" type="password" placeholder="..." />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" /> Authentication</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Require 2FA for admin and photographer accounts</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Magic Links</Label>
                  <p className="text-sm text-muted-foreground">Allow passwordless sign-in via email</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Social Login</Label>
                  <p className="text-sm text-muted-foreground">Allow Google and GitHub sign-in</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Session Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sessionTimeout">Session Timeout (days)</Label>
                <Input id="sessionTimeout" type="number" defaultValue="30" min="1" />
              </div>
              <div>
                <Label htmlFor="rememberMeDuration">Remember Me Duration (days)</Label>
                <Input id="rememberMeDuration" type="number" defaultValue="30" min="1" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Advanced */}
        <TabsContent value="advanced" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Database className="h-5 w-5" /> Maintenance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">Show maintenance page to all non-admin users</p>
                </div>
                <Switch />
              </div>
              <div>
                <Label htmlFor="maintenanceMessage">Maintenance Message</Label>
                <Textarea id="maintenanceMessage" placeholder="We'll be back soon!" rows={3} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BarChart className="h-5 w-5" /> Analytics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="gaMeasurementId">Google Analytics ID</Label>
                <Input id="gaMeasurementId" placeholder="G-XXXXXXXXXX" />
              </div>
              <div>
                <Label htmlFor="gtmContainerId">Google Tag Manager ID</Label>
                <Input id="gtmContainerId" placeholder="GTM-XXXXXXX" />
              </div>
              <div>
                <Label htmlFor="facebookPixelId">Facebook Pixel ID</Label>
                <Input id="facebookPixelId" placeholder="XXXXXXXXXX" />
              </div>
              <div>
                <Label htmlFor="tiktokPixelId">TikTok Pixel ID</Label>
                <Input id="tiktokPixelId" placeholder="XXXXXXXXXX" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Key className="h-5 w-5" /> Auth Secret</CardTitle>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>Changing the auth secret will invalidate all existing sessions. Use with caution.</AlertDescription>
              </Alert>
              <div>
                <Label htmlFor="authSecret">Auth Secret</Label>
                <Input id="authSecret" type="password" placeholder="Generate new secret" />
                <Button variant="outline" size="sm" className="mt-2">Generate New Secret</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Need to import missing components
import { FileText, Upload, Video, CreditCard, Truck, CheckCircle } from "lucide-react";