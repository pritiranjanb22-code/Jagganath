"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Download, Check, CheckCircle, Archive, FileImage, 
  Shield, Eye, EyeOff, Loader2, AlertCircle, Info
} from "lucide-react";
import { GalleryImageData } from "./ProofingGallery";

interface FileDeliveryProps {
  images: GalleryImageData[];
  selectedImages: string[];
  onDownload: (options: DownloadOptions) => Promise<void>;
  watermarkEnabled: boolean;
  downloadOriginal: boolean;
  className?: string;
}

interface DownloadOptions {
  imageIds: string[];
  size: "web" | "original" | "both";
  format: "jpeg" | "png" | "heic";
  watermark: boolean;
  asZip: boolean;
}

interface DownloadHistoryItem {
  date: Date;
  itemCount: number;
  totalSize: number;
  method: "zip" | "links";
  status: "ready" | "preparing" | "expired" | "failed";
  expiresAt?: Date;
  downloadUrl?: string;
}

export function FileDelivery({ 
  images, 
  selectedImages, 
  onDownload, 
  watermarkEnabled, 
  downloadOriginal,
  className 
}: FileDeliveryProps) {
  const [size, setSize] = useState<"web" | "original" | "both">("web");
  const [format, setFormat] = useState<"jpeg" | "png" | "heic">("jpeg");
  const [watermark, setWatermark] = useState(watermarkEnabled);
  const [asZip, setAsZip] = useState(true);
  const [preparing, setPreparing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<DownloadHistoryItem[]>([]);

  const filteredImages = images.filter(img => selectedImages.includes(img.id));
  const totalSize = filteredImages.reduce((sum, img) => sum + img.filesize, 0);
  const estimatedZipSize = totalSize * 0.8; // Rough compression estimate

  const handleDownload = async () => {
    if (selectedImages.length === 0) {
      setError("Please select at least one image");
      return;
    }

    setPreparing(true);
    setProgress(0);
    setError(null);

    let progressInterval: NodeJS.Timeout | null = null;

    try {
      // Simulate progress
      progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      await onDownload({
        imageIds: selectedImages,
        size,
        format,
        watermark,
        asZip,
      });

      clearInterval(progressInterval!);
      setProgress(100);
      
      // Add to history
      setHistory(prev => [{
        date: new Date(),
        itemCount: selectedImages.length,
        totalSize: totalSize,
        method: asZip ? "zip" : "links",
        status: "ready",
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      }, ...prev]);

      setTimeout(() => {
        setPreparing(false);
        setProgress(0);
      }, 1000);
    } catch (err) {
      if (progressInterval) clearInterval(progressInterval);
      setError(err instanceof Error ? err.message : "Download failed");
      setPreparing(false);
      setProgress(0);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getSizeLabel = (size: "web" | "original" | "both") => {
    switch (size) {
      case "web": return "Web Optimized (~2MP, ~1MB each) - Good for social media";
      case "original": return "Full Resolution (Original) - For printing";
      case "both": return "Both Web & Original versions";
    }
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Download Images</h2>
        <p className="text-muted-foreground mt-1">
          {selectedImages.length} of {images.length} images selected • {formatBytes(totalSize)} total
        </p>
      </div>

      {/* Image Selection Tabs */}
      <div className="flex gap-2 border-b pb-2">
        {[
          { id: "favorites", label: "Favorites", count: images.filter(i => i.isFavorite).length },
          { id: "rated", label: "5-Star", count: images.filter(i => i.rating === 5).length },
          { id: "all", label: "All", count: images.length },
        ].map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            className="px-4 py-2 text-sm"
            onClick={() => {
              const filtered = images.filter(img => {
                if (tab.id === "favorites") return img.isFavorite;
                if (tab.id === "rated") return img.rating === 5;
                return true;
              });
              // This would update parent selection state
            }}
          >
            {tab.label} <span className="ml-2 text-muted-foreground">({tab.count})</span>
          </Button>
        ))}
      </div>

      {/* Download Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Download Options
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Size Options */}
          <div>
            <Label className="block mb-3">Image Size</Label>
            <div className="space-y-3">
              {[
                { value: "web", label: "Web Optimized", desc: "~2MP, ~1MB each - Good for social media", icon: Eye },
                { value: "original", label: "Full Resolution", desc: "Original quality - For printing", icon: EyeOff },
                { value: "both", label: "Both Versions", desc: "Download both web and original", icon: FileImage },
              ].map((option) => (
                <label 
                  key={option.value}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer",
                    size === option.value && "border-primary bg-primary/5"
                  )}
                >
                  <input
                    type="radio"
                    name="size"
                    value={option.value}
                    checked={size === option.value}
                    onChange={() => setSize(option.value as any)}
                    className="sr-only"
                  />
                  <div className="p-2 rounded-lg bg-muted">
                    <option.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{option.label}</p>
                    <p className="text-sm text-muted-foreground">{option.desc}</p>
                  </div>
                  {size === option.value && <CheckCircle className="h-5 w-5 text-primary" />}
                </label>
              ))}
            </div>
          </div>

          <Separator />

          {/* Format */}
          <div>
            <Label className="block mb-3">Format</Label>
            <Select value={format} onValueChange={(value: string) => setFormat(value as "jpeg" | "png" | "heic")}>
              <SelectTrigger className="w-full max-w-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jpeg">JPEG (Recommended)</SelectItem>
                <SelectItem value="png">PNG (Lossless)</SelectItem>
                <SelectItem value="heic">HEIC (High Efficiency)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Watermark */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="block mb-1">Watermark</Label>
              <p className="text-sm text-muted-foreground">
                Apply studio watermark ({watermarkEnabled ? "30% opacity, center" : "disabled"})
              </p>
            </div>
            <Checkbox
              checked={watermark}
              onCheckedChange={(checked: boolean) => setWatermark(checked)}
              disabled={!watermarkEnabled}
            />
          </div>

          <Separator />

          {/* Delivery Method */}
          <div>
            <Label className="block mb-3">Delivery Method</Label>
            <div className="space-y-3">
              <label className={cn(
                "flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer",
                asZip ? "border-primary bg-primary/5" : ""
              )}>
                <input
                  type="radio"
                  name="delivery"
                  checked={asZip}
                  onChange={() => setAsZip(true)}
                  className="sr-only"
                />
                <Archive className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium">Single ZIP File</p>
                  <p className="text-sm text-muted-foreground">
                    All images in one compressed file ({formatBytes(estimatedZipSize)})
                    <br />Streamed download, no size limit
                  </p>
                </div>
              </label>
              <label className={cn(
                "flex items-center gap-4 p-4 rounded-lg border transition-all cursor-pointer",
                !asZip ? "border-primary bg-primary/5" : ""
              )}>
                <input
                  type="radio"
                  name="delivery"
                  checked={!asZip}
                  onChange={() => setAsZip(false)}
                  className="sr-only"
                />
                <FileImage className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-medium">Individual Links</p>
                  <p className="text-sm text-muted-foreground">
                    Separate download links for each image
                    <br />Expire in 7 days, {formatBytes(totalSize)} total
                  </p>
                </div>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prepare/Download Button */}
      <div className="space-y-4">
        <Button
          size="lg"
          className="w-full gap-2"
          onClick={handleDownload}
          disabled={preparing || selectedImages.length === 0}
        >
          {preparing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Preparing Download... {progress}%
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              {asZip ? "Prepare ZIP Download" : "Generate Download Links"}
            </>
          )}
        </Button>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {preparing && progress > 0 && (
          <div className="space-y-2">
            <Progress value={progress} className="h-3" />
            <p className="text-sm text-muted-foreground text-center">
              Preparing {selectedImages.length} images... {progress}%
            </p>
          </div>
        )}
      </div>

      {/* Download History */}
      {history.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Download History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {history.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-lg",
                      item.method === "zip" ? "bg-blue-100 text-blue-600" : "bg-green-100 text-green-600"
                    )}>
                      {item.method === "zip" ? <Archive className="h-5 w-5" /> : <FileImage className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-medium">{item.itemCount} images • {formatBytes(item.totalSize)}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.date.toLocaleDateString()} at {item.date.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "px-2 py-1 text-xs rounded-full",
                      item.status === "ready" && "bg-green-100 text-green-700",
                      item.status === "preparing" && "bg-yellow-100 text-yellow-700",
                      item.status === "expired" && "bg-gray-100 text-gray-700",
                      item.status === "failed" && "bg-red-100 text-red-700"
                    )}>
                      {item.status}
                    </span>
                    {item.status === "ready" && item.downloadUrl && (
                      <Button variant="ghost" size="sm" onClick={() => window.open(item.downloadUrl!, "_blank")}>
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Info Box */}
      <Alert className="border-primary/20 bg-primary/5">
        <Info className="h-4 w-4" />
        <AlertDescription className="space-y-2">
          <p><strong>Download Links:</strong> Expire in 7 days. Download promptly.</p>
          <p><strong>Watermark:</strong> Applied to web versions only. Originals are clean.</p>
          <p><strong>ZIP Files:</strong> Streamed directly - no server size limits.</p>
          <p><strong>Formats:</strong> JPEG for photos, PNG for graphics, HEIC for space savings.</p>
        </AlertDescription>
      </Alert>
    </div>
  );
}