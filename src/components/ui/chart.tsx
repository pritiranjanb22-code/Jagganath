"use client";

import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "@/lib/utils";

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex aspect-video justify-center text-xs [&_.recharts-cartesian-grid-stroke]:stroke-muted/50 [&_.recharts-cartesian-grid-stroke]:stroke-dasharray-[3_3] [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke]]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid[stroke]]:stroke-muted/50 [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line[stroke]]:stroke-border [&_.recharts-sector[stroke]]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
      className
    )}
    {...props}
  />
));
ChartContainer.displayName = "ChartContainer";

const ChartStyle = ({
  children,
  className,
  ...props
}: React.SVGAttributes<SVGRectElement> & { className?: string; children?: React.ReactNode }) => (
  <RechartsPrimitive.ResponsiveContainer className={cn("h-full w-full", className)} {...props}>
    {React.isValidElement(children) ? children : Array.isArray(children) ? children[0] : <div />}
  </RechartsPrimitive.ResponsiveContainer>
);
ChartStyle.displayName = "ChartStyle";

const ChartTooltip = React.forwardRef<
  any,
  React.ComponentPropsWithoutRef<typeof RechartsPrimitive.Tooltip>
>(({ ...props }, ref) => (
  <RechartsPrimitive.Tooltip
    ref={ref}
    contentStyle={{
      backgroundColor: "hsl(var(--background))",
      border: "1px solid hsl(var(--border))",
      borderRadius: "0.5rem",
      boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
    }}
    {...props}
  />
));
ChartTooltip.displayName = "ChartTooltip";

const ChartLegend = React.forwardRef<
  any,
  React.ComponentPropsWithoutRef<typeof RechartsPrimitive.Legend>
>(({ className, ...props }) => (
  <RechartsPrimitive.Legend
    className={cn("text-muted-foreground", className)}
    {...props}
  />
));
ChartLegend.displayName = "ChartLegend";

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div"> & {
    active?: boolean;
    payload?: Array<{
      name: string;
      value: number | string;
      color: string;
      dataKey: string;
    }>;
    label?: string;
  }
>(({ className, active, payload, label, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("grid gap-1 text-muted-foreground", className)}
    {...props}
  >
    {active && label && (
      <div className="font-medium text-foreground">{label}</div>
    )}
    {payload?.map((item, index) => (
      <div
        key={index}
        className="flex items-center gap-1.5"
        style={{ color: item.color }}
      >
        <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
        <span className="text-xs font-medium">{item.name}</span>
        <span className="text-xs font-semibold">{item.value}</span>
      </div>
    ))}
  </div>
));
ChartTooltipContent.displayName = "ChartTooltipContent";

export {
  ChartContainer,
  ChartStyle,
  ChartTooltip,
  ChartLegend,
  ChartTooltipContent,
};