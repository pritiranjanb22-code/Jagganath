"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Mail, Users, Calendar, Sparkles, Camera, Palette, Music } from "lucide-react";

interface EventDetailsFormProps {
  initialData?: Partial<EventDetailsData>;
  onChange: (data: EventDetailsData) => void;
  sessionType?: string;
  disabled?: boolean;
  className?: string;
}

export interface EventDetailsData {
  // Contact
  fullName: string;
  email: string;
  phone: string;
  smsUpdates: boolean;
  
  // Event
  eventName: string;
  venueAddress: string;
  guestCount: string;
  referralSource: string;
  
  // Session-specific
  questionnaire: Record<string, any>;
  
  // Add-ons (handled separately but passed through)
  addOns: Record<string, number>;
}

const REFERRAL_SOURCES = [
  "Instagram",
  "Facebook",
  "Google Search",
  "Friend Referral",
  "Wedding Planner",
  "Venue Recommendation",
  "Other",
];

const SESSION_QUESTIONNAIRES: Record<string, QuestionnaireField[]> = {
  WEDDING: [
    { key: "ceremonyTime", label: "Ceremony Start Time", type: "time", required: true },
    { key: "receptionEndTime", label: "Reception End Time", type: "time", required: true },
    { key: "gettingReady", label: "Getting Ready Coverage?", type: "checkbox" },
    { key: "firstLook", label: "First Look Session?", type: "checkbox" },
    { key: "specialShots", label: "Must-Have Shots / Special Requests", type: "textarea" },
    { key: "vendors", label: "Vendor List (Planner, Florist, DJ, etc.)", type: "textarea" },
  ],
  PORTRAIT: [
    { key: "sessionStyle", label: "Preferred Style", type: "select", options: ["Natural/Lifestyle", "Studio/Posed", "Artistic/Creative", "Environmental"] },
    { key: "outfitChanges", label: "Number of Outfit Changes", type: "number" },
    { key: "locationIdeas", label: "Location Preferences", type: "textarea" },
    { key: "props", label: "Props or Special Items to Include", type: "textarea" },
  ],
  COMMERCIAL: [
    { key: "brandGuidelines", label: "Brand Guidelines / Mood Board", type: "textarea" },
    { key: "usageRights", label: "Intended Usage", type: "select", options: ["Web/Social Only", "Print Marketing", "National Campaign", "Global/All Media"] },
    { key: "products", label: "Products to Photograph", type: "textarea" },
    { key: "styling", label: "Styling/Props Provided?", type: "checkbox" },
  ],
  EVENT: [
    { key: "eventType", label: "Event Type", type: "select", options: ["Corporate", "Birthday", "Anniversary", "Conference", "Gala", "Fundraiser", "Other"] },
    { key: "schedule", label: "Event Schedule / Timeline", type: "textarea" },
    { key: "keyMoments", label: "Key Moments to Capture", type: "textarea" },
    { key: "vipGuests", label: "VIP Guests / Speakers", type: "textarea" },
  ],
  ENGAGEMENT: [
    { key: "location", label: "Preferred Location", type: "textarea" },
    { key: "vibe", label: "Desired Vibe", type: "select", options: ["Romantic", "Playful/Fun", "Adventure", "Urban/City", "Nature/Outdoors"] },
    { key: "outfits", label: "Outfit Plans", type: "textarea" },
    { key: "props", label: "Props (Signs, Balloons, etc.)", type: "textarea" },
  ],
};

interface QuestionnaireField {
  key: string;
  label: string;
  type: "text" | "textarea" | "select" | "checkbox" | "number" | "time";
  required?: boolean;
  options?: string[];
}

export function EventDetailsForm({ 
  initialData = {}, 
  onChange, 
  sessionType,
  disabled,
  className 
}: EventDetailsFormProps) {
  const [formData, setFormData] = useState<EventDetailsData>({
    fullName: "",
    email: "",
    phone: "",
    smsUpdates: true,
    eventName: "",
    venueAddress: "",
    guestCount: "",
    referralSource: "",
    questionnaire: {},
    addOns: {},
    ...initialData,
  });

  const questionnaireFields = sessionType ? SESSION_QUESTIONNAIRES[sessionType.toUpperCase()] || [] : [];

  const handleChange = (key: string, value: any) => {
    const newData = { ...formData, [key]: value };
    setFormData(newData);
    onChange(newData);
  };

  const handleQuestionnaireChange = (key: string, value: any) => {
    const newQuestionnaire = { ...formData.questionnaire, [key]: value };
    const newData = { ...formData, questionnaire: newQuestionnaire };
    setFormData(newData);
    onChange(newData);
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                disabled={disabled}
                placeholder="John Smith"
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                disabled={disabled}
                placeholder="john@example.com"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                disabled={disabled}
                placeholder="(555) 123-4567"
              />
            </div>
            <div className="flex items-center">
              <Checkbox
                id="smsUpdates"
                checked={formData.smsUpdates}
                onCheckedChange={(checked) => handleChange("smsUpdates", checked)}
                disabled={disabled}
              />
              <Label htmlFor="smsUpdates" className="ml-2 text-sm">
                Receive SMS updates about your booking
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Event Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Event Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="eventName">Event / Session Name *</Label>
            <Input
              id="eventName"
              value={formData.eventName}
              onChange={(e) => handleChange("eventName", e.target.value)}
              disabled={disabled}
              placeholder={sessionType === "WEDDING" ? "Smith & Johnson Wedding" : "Executive Headshots Session"}
            />
          </div>

          <div>
            <Label htmlFor="venueAddress">Venue Address *</Label>
            <Textarea
              id="venueAddress"
              value={formData.venueAddress}
              onChange={(e) => handleChange("venueAddress", e.target.value)}
              disabled={disabled}
              placeholder="123 Main St, City, State ZIP"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="guestCount">Estimated Guest Count</Label>
              <Input
                id="guestCount"
                type="number"
                value={formData.guestCount}
                onChange={(e) => handleChange("guestCount", e.target.value)}
                disabled={disabled}
                placeholder="150"
              />
            </div>
            <div>
              <Label htmlFor="referralSource">How did you hear about us?</Label>
              <Select
                value={formData.referralSource}
                onValueChange={(value) => handleChange("referralSource", value)}
                disabled={disabled}
              >
                <SelectTrigger id="referralSource">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {REFERRAL_SOURCES.map((source) => (
                    <SelectItem key={source} value={source}>{source}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Session-Specific Questionnaire */}
      {questionnaireFields.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              {sessionType} Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {questionnaireFields.map((field) => (
              <div key={field.key}>
                <Label htmlFor={field.key}>
                  {field.label} {field.required && <span className="text-red-500 ml-1">*</span>}
                </Label>
                {field.type === "textarea" && (
                  <Textarea
                    id={field.key}
                    value={formData.questionnaire[field.key] || ""}
                    onChange={(e) => handleQuestionnaireChange(field.key, e.target.value)}
                    disabled={disabled}
                    rows={3}
                    placeholder={`Tell us about ${field.label.toLowerCase()}`}
                  />
                )}
                {field.type === "select" && field.options && (
                  <Select
                    value={formData.questionnaire[field.key] || ""}
                    onValueChange={(value) => handleQuestionnaireChange(field.key, value)}
                    disabled={disabled}
                  >
                    <SelectTrigger id={field.key}>
                      <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {field.type === "checkbox" && (
                  <div className="flex items-center">
                    <Checkbox
                      id={field.key}
                      checked={formData.questionnaire[field.key] || false}
                      onCheckedChange={(checked) => handleQuestionnaireChange(field.key, checked)}
                      disabled={disabled}
                    />
                    <Label htmlFor={field.key} className="ml-2">Yes</Label>
                  </div>
                )}
                {field.type === "number" && (
                  <Input
                    id={field.key}
                    type="number"
                    value={formData.questionnaire[field.key] || ""}
                    onChange={(e) => handleQuestionnaireChange(field.key, e.target.value)}
                    disabled={disabled}
                    placeholder="0"
                  />
                )}
                {field.type === "time" && (
                  <Input
                    id={field.key}
                    type="time"
                    value={formData.questionnaire[field.key] || ""}
                    onChange={(e) => handleQuestionnaireChange(field.key, e.target.value)}
                    disabled={disabled}
                  />
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Special Requests (always shown) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Special Requests & Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={formData.questionnaire.specialRequests || ""}
            onChange={(e) => handleQuestionnaireChange("specialRequests", e.target.value)}
            disabled={disabled}
            rows={4}
            placeholder="Any specific shots, styles, or details we should know about? Dietary restrictions, accessibility needs, etc."
          />
        </CardContent>
      </Card>
    </div>
  );
}