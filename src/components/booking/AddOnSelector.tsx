"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Plus, Minus, Sparkles, Camera, Zap, Image, BookOpen, Truck, Wrench } from "lucide-react";

interface AddOn {
  id: string;
  name: string;
  description?: string;
  price: number;
  type: string;
  isRequired: boolean;
  maxQuantity?: number;
  icon?: string;
}

interface AddOnSelectorProps {
  addOns: AddOn[];
  selectedAddOns: Record<string, number>;
  onChange: (addOnId: string, quantity: number) => void;
  disabled?: boolean;
  showPrices?: boolean;
  className?: string;
}

const ADD_ON_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  SECOND_SHOOTER: Camera,
  DRONE: Zap,
  ALBUM: BookOpen,
  PRINTS: Image,
  RUSH_DELIVERY: Truck,
  RAW_FILES: Wrench,
  ENGAGEMENT_SESSION: Sparkles,
  PARENT_ALBUM: BookOpen,
  USB_DRIVE: Image,
  CANVAS: Image,
  DEFAULT: Sparkles,
};

function getIcon(type: string) {
  return ADD_ON_ICONS[type] || ADD_ON_ICONS.DEFAULT;
}

export function AddOnSelector({ 
  addOns, 
  selectedAddOns, 
  onChange, 
  disabled,
  showPrices = true,
  className 
}: AddOnSelectorProps) {
  const totalAddOns = Object.values(selectedAddOns).reduce((sum, qty) => sum + qty, 0);
  const totalPrice = addOns.reduce((sum, addOn) => {
    const qty = selectedAddOns[addOn.id] || 0;
    return sum + addOn.price * qty;
  }, 0);

  return (
    <div className={cn("space-y-4", className)}>
      {totalAddOns > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-medium">Add-ons Selected</span>
              <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {totalAddOns}
              </span>
            </div>
            <span className="font-semibold text-primary">${totalPrice.toLocaleString()}</span>
          </div>
        </div>
      )}

      <div className="space-y-3" role="list" aria-label="Available add-ons">
        {addOns.map((addOn) => {
          const qty = selectedAddOns[addOn.id] || 0;
          const Icon = getIcon(addOn.type);
          const maxQty = addOn.maxQuantity || 10;
          
          return (
            <Card 
              key={addOn.id} 
              className={cn(
                "transition-all",
                qty > 0 && "ring-1 ring-primary border-primary/20 bg-primary/5"
              )}
              role="listitem"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className={cn(
                      "flex-shrink-0 p-3 rounded-xl",
                      qty > 0 ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    )}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-base">{addOn.name}</CardTitle>
                        {addOn.isRequired && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{addOn.description}</p>
                      {showPrices && (
                        <p className="text-sm font-medium text-primary mt-1">
                          ${addOn.price.toLocaleString()}{qty > 1 ? ` × ${qty}` : ""}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {showPrices && qty > 0 && (
                      <span className="font-semibold text-primary whitespace-nowrap">
                        ${(addOn.price * qty).toLocaleString()}
                      </span>
                    )}
                    <div className="flex items-center gap-1 border rounded-lg overflow-hidden" role="group" aria-label={`${addOn.name} quantity`}>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onChange(addOn.id, Math.max(0, qty - 1))}
                        disabled={qty <= 0 || disabled}
                        aria-label={`Decrease ${addOn.name} quantity`}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-10 text-center font-medium" aria-live="polite">
                        {qty}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => qty < maxQty && onChange(addOn.id, qty + 1)}
                        disabled={qty >= maxQty || disabled}
                        aria-label={`Increase ${addOn.name} quantity`}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {qty === 0 && !addOn.isRequired && !disabled && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onChange(addOn.id, 1)}
                        className="h-8 px-3"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {addOns.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Sparkles className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No add-ons available for this package</p>
        </div>
      )}
    </div>
  );
}

// Compact version for inline use
export function CompactAddOnSelector({ 
  addOns, 
  selectedAddOns, 
  onChange, 
  disabled,
  className 
}: Omit<AddOnSelectorProps, "showPrices">) {
  return (
    <div className={cn("space-y-2", className)}>
      {addOns.map((addOn) => {
        const qty = selectedAddOns[addOn.id] || 0;
        const Icon = getIcon(addOn.type);
        
        return (
          <div 
            key={addOn.id} 
            className={cn(
              "flex items-center justify-between p-3 rounded-lg border transition-all",
              qty > 0 && "bg-primary/5 border-primary/20"
            )}
          >
            <div className="flex items-center gap-3 flex-1">
              <div className={cn(
                "p-2 rounded-lg",
                qty > 0 ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
              )}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">{addOn.name}</p>
                <p className="text-sm text-muted-foreground">{addOn.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-primary whitespace-nowrap">
                ${addOn.price.toLocaleString()}
              </span>
              <div className="flex items-center gap-1 border rounded-lg overflow-hidden">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => onChange(addOn.id, Math.max(0, qty - 1))}
                  disabled={qty <= 0 || disabled}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => onChange(addOn.id, qty + 1)}
                  disabled={disabled}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}