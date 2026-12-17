"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { Check, PenTool, Download, FileText, Shield, AlertCircle } from "lucide-react";

interface ContractViewerProps {
  contractHtml: string;
  contractTitle: string;
  bookingNumber: string;
  clientName: string;
  onSign: (signatureData: string, signedBy: string) => Promise<void>;
  onDownload?: () => void;
  signed?: boolean;
  signedAt?: Date;
  signedBy?: string;
  disabled?: boolean;
  className?: string;
}

export function ContractViewer({ 
  contractHtml, 
  contractTitle, 
  bookingNumber, 
  clientName,
  onSign, 
  onDownload,
  signed,
  signedAt,
  signedBy,
  disabled,
  className 
}: ContractViewerProps) {
  const [signatureMode, setSignatureMode] = useState<"draw" | "type" | "upload">("draw");
  const [drawnSignature, setDrawnSignature] = useState<string>("");
  const [typedSignature, setTypedSignature] = useState("");
  const [uploadedSignature, setUploadedSignature] = useState<string>("");
  const [signedName, setSignedName] = useState(clientName);
  const [agreed, setAgreed] = useState(false);
  const [signing, setSigning] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);

  // Canvas drawing logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = 200;
    ctx.strokeStyle = "#1a1a1a";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const handleStart = (e: MouseEvent | TouchEvent) => {
      if (disabled) return;
      setDrawing(true);
      const rect = canvas.getBoundingClientRect();
      const x = (e instanceof MouseEvent ? e.clientX : e.touches[0].clientX) - rect.left;
      const y = (e instanceof MouseEvent ? e.clientY : e.touches[0].clientY) - rect.top;
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!drawing || disabled) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e instanceof MouseEvent ? e.clientX : e.touches[0].clientX) - rect.left;
      const y = (e instanceof MouseEvent ? e.clientY : e.touches[0].clientY) - rect.top;
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const handleEnd = () => {
      setDrawing(false);
      const dataUrl = canvas.toDataURL("image/png");
      setDrawnSignature(dataUrl);
    };

    canvas.addEventListener("mousedown", handleStart);
    canvas.addEventListener("mousemove", handleMove);
    canvas.addEventListener("mouseup", handleEnd);
    canvas.addEventListener("mouseleave", handleEnd);
    canvas.addEventListener("touchstart", handleStart, { passive: true });
    canvas.addEventListener("touchmove", handleMove, { passive: true });
    canvas.addEventListener("touchend", handleEnd);

    return () => {
      canvas.removeEventListener("mousedown", handleStart);
      canvas.removeEventListener("mousemove", handleMove);
      canvas.removeEventListener("mouseup", handleEnd);
      canvas.removeEventListener("mouseleave", handleEnd);
      canvas.removeEventListener("touchstart", handleStart);
      canvas.removeEventListener("touchmove", handleMove);
      canvas.removeEventListener("touchend", handleEnd);
    };
  }, [disabled]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setDrawnSignature("");
  };

  const getSignatureData = () => {
    switch (signatureMode) {
      case "draw":
        return drawnSignature;
      case "type":
        return typedSignature;
      case "upload":
        return uploadedSignature;
      default:
        return "";
    }
  };

  const handleSign = async () => {
    if (!agreed) return;
    const signatureData = getSignatureData();
    if (!signatureData && signatureMode !== "type") {
      alert("Please provide your signature");
      return;
    }
    if (!signedName.trim()) {
      alert("Please enter your name");
      return;
    }

    setSigning(true);
    try {
      await onSign(signatureData || typedSignature, signedName);
    } catch (error) {
      console.error("Signing failed:", error);
      alert("Failed to sign contract. Please try again.");
    } finally {
      setSigning(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedSignature(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  if (signed) {
    return (
      <Card className={cn("border-green-200 bg-green-50", className)}>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-full">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-green-800">Contract Signed</CardTitle>
              <p className="text-sm text-green-600">
                Signed by {signedBy} on {signedAt ? new Date(signedAt).toLocaleDateString() : "recently"}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Button variant="outline" onClick={onDownload} disabled={!onDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download Signed Contract
            </Button>
            <Button variant="outline" onClick={() => window.open(contractHtml, "_blank")}>
              <FileText className="h-4 w-4 mr-2" />
              View Contract
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Contract Header */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{contractTitle}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">Booking #{bookingNumber} • {clientName}</p>
            </div>
            <Shield className="h-8 w-8 text-primary/50" />
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={onDownload} disabled={!onDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.open(contractHtml, "_blank")}>
              <FileText className="h-4 w-4 mr-2" />
              View Full Screen
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contract Content */}
      <Card>
        <CardHeader>
          <CardTitle>Contract Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <div 
            className="prose prose-sm max-h-[500px] overflow-y-auto p-4 border rounded-lg bg-muted/30"
            dangerouslySetInnerHTML={{ __html: contractHtml }}
          />
        </CardContent>
      </Card>

      {/* Signature Section */}
      <Card className="border-amber-200 bg-amber-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            <CardTitle className="text-amber-800">Signature Required</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="signedName">Full Legal Name *</Label>
              <Input
                id="signedName"
                value={signedName}
                onChange={(e) => setSignedName(e.target.value)}
                disabled={disabled || signed}
                placeholder="John A. Smith"
              />
            </div>
            <div className="flex items-center">
              <Checkbox
                id="agreed"
                checked={agreed}
                onCheckedChange={(checked: boolean) => setAgreed(checked)}
                disabled={disabled || signed}
              />
              <Label htmlFor="agreed" className="ml-2 text-sm">
                I have read and agree to the terms and conditions of this contract. 
                I understand this is a legally binding agreement.
              </Label>
            </div>
          </div>

          <Separator />

          {/* Signature Methods */}
          <div>
            <Label className="block text-sm font-medium mb-3">Signature Method</Label>
            <div className="flex gap-2 mb-4" role="radiogroup">
              {(["draw", "type", "upload"] as const).map((mode: "draw" | "type" | "upload") => (
                <Button
                  key={mode}
                  type="button"
                  role="radio"
                  aria-checked={signatureMode === mode}
                  variant={signatureMode === mode ? "default" : "outline"}
                  className="flex-1"
                  onClick={() => setSignatureMode(mode)}
                  disabled={disabled || signed}
                >
                  {mode === "draw" && <PenTool className="h-4 w-4 mr-2" />}
                  {mode === "type" && <FileText className="h-4 w-4 mr-2" />}
                  {mode === "upload" && <Download className="h-4 w-4 mr-2" />}
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </Button>
              ))}
            </div>

            {signatureMode === "draw" && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Draw your signature below</p>
                <div className="border-2 border-dashed rounded-lg">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-48 cursor-crosshair touch-none"
                    style={{ backgroundColor: "white" }}
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" onClick={clearCanvas} disabled={disabled}>
                    Clear
                  </Button>
                  {drawnSignature && (
                    <Button type="button" variant="ghost" size="sm">
                      <Check className="h-4 w-4 mr-1" />
                      Signature captured
                    </Button>
                  )}
                </div>
              </div>
            )}

            {signatureMode === "type" && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Type your full legal name as your signature</p>
                <Input
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  disabled={disabled}
                  placeholder="John A. Smith"
                  className="font-serif text-lg tracking-wider text-center"
                />
                {typedSignature && (
                  <div className="p-4 bg-muted rounded-lg font-serif text-lg tracking-wider text-center border">
                    {typedSignature}
                  </div>
                )}
              </div>
            )}

            {signatureMode === "upload" && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Upload an image of your signature (PNG, JPG)</p>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={disabled}
                  className="w-full"
                />
                {uploadedSignature && (
                  <div className="p-4 bg-muted rounded-lg border text-center">
                    <img src={uploadedSignature} alt="Uploaded signature" className="max-h-32 mx-auto" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sign Button */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                className="w-full"
                size="lg"
                onClick={handleSign}
                disabled={!agreed || !getSignatureData() || !signedName.trim() || signing || disabled}
              >
                {signing ? (
                  <>
                    <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Signing...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Sign Contract & Continue to Payment
                  </>
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirm Signature</AlertDialogTitle>
                <AlertDialogDescription>
                  By confirming, you are legally signing this contract. Your electronic signature has the same legal effect as a handwritten signature. Are you sure you want to proceed?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleSign} disabled={signing}>
                  Yes, Sign Contract
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}

// Need to import Input
import { Input } from "@/components/ui/input";