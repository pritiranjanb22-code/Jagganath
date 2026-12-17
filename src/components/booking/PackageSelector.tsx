"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Check, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { PackageWithAddOns as PackageWithAddOnsType } from "@/lib/constants";

interface PackageWithAddOns extends PackageWithAddOnsType {
}

interface PackageCardProps {
  pkg: PackageWithAddOns;
  selected: boolean;
  onSelect: (pkg: PackageWithAddOns) => void;
  onAddOnToggle?: (addOnId: string, quantity: number) => void;
  selectedAddOns?: Record<string, number>;
  disabled?: boolean;
}

function PackageCard({ pkg, selected, onSelect, onAddOnToggle, selectedAddOns = {}, disabled }: PackageCardProps) {
  const basePrice = Number(pkg.basePrice);
  const depositType = pkg.depositType || "PERCENTAGE";
  const depositValue = Number(pkg.depositValue || 25);
  const depositAmount = depositType === "PERCENTAGE" 
    ? basePrice * (depositValue / 100) 
    : depositValue;
  const [showDetails, setShowDetails] = useState(false);
  const [expandedAddOns, setExpandedAddOns] = useState<string[]>([]);

  const addOnsTotal = pkg.addOns?.reduce((sum, addOn) => {
    const qty = selectedAddOns[addOn.id] || 0;
    return sum + Number(addOn.price) * qty;
  }, 0) || 0;

  const totalPrice = basePrice + addOnsTotal;
  const totalDeposit = depositType === "PERCENTAGE" 
    ? totalPrice * (depositValue / 100) 
    : depositValue + (depositType === "FIXED" ? addOnsTotal * 0.25 : 0);

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all",
      selected && "ring-2 ring-primary ring-offset-2 border-primary",
      disabled && "opacity-50"
    )}>
      {pkg.isFeatured && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/50" />
      )}
      
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">{pkg.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{pkg.shortDescription || pkg.description?.slice(0, 100)}</p>
          </div>
          {pkg.isFeatured && (
            <span className="flex items-center gap-1 px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
              <Sparkles className="h-3 w-3" />
              Most Popular
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Price */}
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-3xl font-bold">${totalPrice.toLocaleString()}</span>
            <span className="text-muted-foreground ml-2">total</span>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Deposit due now</p>
            <p className="font-semibold text-primary">${totalDeposit.toLocaleString()}</p>
          </div>
        </div>

        <Separator />

        {/* Duration & Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Duration</p>
            <p className="font-medium">{pkg.durationMinutes / 60}h {pkg.durationMinutes % 60 > 0 ? `${pkg.durationMinutes % 60}min` : ""}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Delivery</p>
            <p className="font-medium">{pkg.deliveryTimeDays} days</p>
          </div>
          <div>
            <p className="text-muted-foreground">Revisions</p>
            <p className="font-medium">{pkg.revisionsIncluded} included</p>
          </div>
          <div>
            <p className="text-muted-foreground">Photographers</p>
            <p className="font-medium">{pkg.includes?.some(i => i.toLowerCase().includes("2nd") || i.toLowerCase().includes("second")) ? "2" : "1"}</p>
          </div>
        </div>

        {/* What's Included - Expandable */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-2 text-left p-0"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? (
            <>
              <ChevronUp className="h-4 w-4" />
              Hide details
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" />
              What's included ({pkg.includes?.length || 0})
            </>
          )}
        </Button>

        {showDetails && (
          <div className="space-y-2 pt-2 border-t">
            <h4 className="font-medium text-sm">Included</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {pkg.includes?.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            
            {pkg.excludes && pkg.excludes.length > 0 && (
              <>
                <h4 className="font-medium text-sm mt-3">Not included</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {pkg.excludes.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted-foreground/60">
                      <span className="h-4 w-4 flex-shrink-0">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        {/* Add-ons */}
        {pkg.addOns && pkg.addOns.length > 0 && (
          <div className="space-y-3 pt-2 border-t">
            <h4 className="font-medium">Popular Add-ons</h4>
            <div className="space-y-2">
              {pkg.addOns.map((addOn) => {
                const qty = selectedAddOns[addOn.id] || 0;
                const isExpanded = expandedAddOns.includes(addOn.id);
                
                return (
                  <div key={addOn.id} className="border rounded-lg p-3 bg-muted/30">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{addOn.name}</p>
                        <p className="text-sm text-muted-foreground">{addOn.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">${Number(addOn.price).toLocaleString()}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setExpandedAddOns(prev => 
                            prev.includes(addOn.id) 
                              ? prev.filter(id => id !== addOn.id) 
                              : [...prev, addOn.id]
                          )}
                          className="h-7 w-7"
                        >
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    
                    {isExpanded && (
                      <div className="mt-3 flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onAddOnToggle?.(addOn.id, Math.max(0, qty - 1))}
                          disabled={qty <= 0}
                        >
                          −
                        </Button>
                        <span className="w-8 text-center font-medium">{qty}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onAddOnToggle?.(addOn.id, qty + 1)}
                          disabled={(addOn.maxQuantity && qty >= addOn.maxQuantity) || disabled}
                        >
                          +
                        </Button>
                        {addOn.isRequired && (
                          <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">Required</span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Select Button */}
        <Button
          className="w-full"
          size="lg"
          variant={selected ? "default" : "outline"}
          onClick={() => !disabled && onSelect(pkg)}
          disabled={disabled || (pkg.addOns?.some(a => a.isRequired && !(selectedAddOns[a.id] || 0)))}
        >
          {selected ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Selected
            </>
          ) : (
            "Select this package"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}

export interface PackageSelectorProps {
  packages: PackageWithAddOns[];
  selectedPackage?: PackageWithAddOns;
  onSelect: (pkg: PackageWithAddOns) => void;
  onAddOnToggle: (addOnId: string, quantity: number) => void;
  selectedAddOns: Record<string, number>;
  disabled?: boolean;
  className?: string;
}

export function PackageSelector({ 
  packages, 
  selectedPackage, 
  onSelect, 
  onAddOnToggle,
  selectedAddOns,
  disabled,
  className 
}: PackageSelectorProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <h2 className="text-2xl font-semibold">Choose Your Package</h2>
        <p className="text-muted-foreground mt-1">Each package includes different levels of coverage and deliverables</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" role="radiogroup" aria-label="Packages">
        {packages.map((pkg) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            selected={selectedPackage?.id === pkg.id}
            onSelect={onSelect}
            onAddOnToggle={onAddOnToggle}
            selectedAddOns={selectedAddOns}
            disabled={disabled}
          />
        ))}
      </div>

      {selectedPackage && (
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
          <h3 className="font-semibold text-primary mb-3">Your Selection</h3>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <dt className="text-muted-foreground">Package</dt>
            <dd className="font-medium">{selectedPackage.name}</dd>
            <dt className="text-muted-foreground">Base Price</dt>
            <dd className="font-medium">${Number(selectedPackage.basePrice).toLocaleString()}</dd>
            <dt className="text-muted-foreground">Add-ons</dt>
            <dd className="font-medium">${Object.entries(selectedAddOns).reduce((sum, [id, qty]) => {
              const addOn = selectedPackage.addOns?.find(a => a.id === id);
              return sum + (addOn ? Number(addOn.price) * qty : 0);
            }, 0).toLocaleString()}</dd>
            <dt className="text-muted-foreground">Total</dt>
            <dd className="font-medium text-lg text-primary">
              ${(Number(selectedPackage.basePrice) + Object.entries(selectedAddOns).reduce((sum, [id, qty]) => {
                const addOn = selectedPackage.addOns?.find(a => a.id === id);
                return sum + (addOn ? Number(addOn.price) * qty : 0);
              }, 0)).toLocaleString()}
            </dd>
          </dl>
        </div>
      )}
    </div>
  );
}