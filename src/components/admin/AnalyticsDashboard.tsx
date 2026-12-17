"use client";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, Calendar, Users, ShoppingBag, 
  TrendingUp, TrendingDown, ArrowRight, Download,
  BarChart, PieChart, LineChart, Activity
} from "lucide-react";
import { 
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
} from "@/components/ui/chart";

// Mock data for charts
const revenueData = [
  { month: "Jan", revenue: 12500, bookings: 8 },
  { month: "Feb", revenue: 15200, bookings: 10 },
  { month: "Mar", revenue: 18900, bookings: 12 },
  { month: "Apr", revenue: 22100, bookings: 14 },
  { month: "May", revenue: 25600, bookings: 16 },
  { month: "Jun", revenue: 28400, bookings: 18 },
  { month: "Jul", revenue: 31200, bookings: 20 },
  { month: "Aug", revenue: 29800, bookings: 19 },
  { month: "Sep", revenue: 26500, bookings: 17 },
  { month: "Oct", revenue: 23400, bookings: 15 },
  { month: "Nov", revenue: 20100, bookings: 13 },
  { month: "Dec", revenue: 17800, bookings: 11 },
];

const bookingsByType = [
  { name: "Wedding", value: 45, color: "#f43f5e" },
  { name: "Portrait", value: 25, color: "#3b82f6" },
  { name: "Commercial", value: 15, color: "#8b5cf6" },
  { name: "Event", value: 10, color: "#f97316" },
  { name: "Other", value: 5, color: "#6b7280" },
];

const photographerUtilization = [
  { name: "Sarah J.", utilization: 85, color: "#f43f5e" },
  { name: "Mike C.", utilization: 72, color: "#3b82f6" },
  { name: "Emma D.", utilization: 60, color: "#8b5cf6" },
];

const funnelData = [
  { stage: "Visits", value: 10000, color: "#6b7280" },
  { stage: "Package Views", value: 2500, color: "#3b82f6" },
  { stage: "Date Checks", value: 800, color: "#8b5cf6" },
  { stage: "Contract Views", value: 450, color: "#f97316" },
  { stage: "Deposits Paid", value: 320, color: "#10b981" },
  { stage: "Confirmed", value: 280, color: "#059669" },
];

const topPackages = [
  { name: "Premium Wedding", bookings: 42, revenue: 231000 },
  { name: "Essential Wedding", bookings: 28, revenue: 84000 },
  { name: "Full-Day Commercial", bookings: 18, revenue: 72000 },
  { name: "Event Coverage", bookings: 35, revenue: 77000 },
  { name: "Family Portraits", bookings: 22, revenue: 19800 },
];

const referralSources = [
  { source: "Instagram", count: 89, percentage: 35.6 },
  { source: "Google Search", count: 67, percentage: 26.8 },
  { source: "Friend Referral", count: 54, percentage: 21.6 },
  { source: "Wedding Planner", count: 23, percentage: 9.2 },
  { source: "Venue Recommendation", count: 17, percentage: 6.8 },
];

interface AnalyticsDashboardProps {
  className?: string;
}

export function AnalyticsDashboard({ className }: AnalyticsDashboardProps) {
  const [dateRange, setDateRange] = useState("30d");

  const kpis = [
    { 
      label: "Total Revenue", 
      value: "$127,450", 
      change: "+12.5%", 
      trend: "up",
      icon: DollarSign,
      color: "text-green-500",
    },
    { 
      label: "Total Bookings", 
      value: "156", 
      change: "+8.2%", 
      trend: "up",
      icon: Calendar,
      color: "text-blue-500",
    },
    { 
      label: "Avg Order Value", 
      value: "$817", 
      change: "+5.1%", 
      trend: "up",
      icon: ShoppingBag,
      color: "text-purple-500",
    },
    { 
      label: "Conversion Rate", 
      value: "18.5%", 
      change: "+2.1%", 
      trend: "up",
      icon: TrendingUp,
      color: "text-amber-500",
    },
    { 
      label: "Gallery Views", 
      value: "12.4K", 
      change: "+22%", 
      trend: "up",
      icon: Activity,
      color: "text-pink-500",
    },
    { 
      label: "Client Retention", 
      value: "35%", 
      change: "+8%", 
      trend: "up",
      icon: Users,
      color: "text-indigo-500",
    },
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Track your studio's performance and growth</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  <p className="text-3xl font-bold mt-1">{kpi.value}</p>
                </div>
                <div className={cn("p-3 rounded-xl", kpi.color + "/10")}>
                  <kpi.icon className={cn("h-6 w-6", kpi.color)} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1">
                <span className={cn(
                  "text-sm font-medium",
                  kpi.trend === "up" ? "text-green-600" : "text-red-600"
                )}>
                  {kpi.trend === "up" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  {kpi.change}
                </span>
                <span className="text-sm text-muted-foreground">vs previous period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5" />
              Revenue Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <ChartTooltipContent>
                <div className="space-y-1">
                  <p className="font-medium">{revenueData[0]?.month}</p>
                  <p>Revenue: $12,500</p>
                  <p>Bookings: 8</p>
                </div>
              </ChartTooltipContent>
            </ChartContainer>
            {/* Placeholder for actual chart - would use Recharts */}
            <div className="h-64 flex items-end justify-around p-4">
              {revenueData.map((d, i) => (
                <div key={d.month} className="flex flex-col items-center flex-1">
                  <div 
                    className="w-full bg-primary rounded-t transition-all hover:opacity-80"
                    style={{ height: `${(d.revenue / 32000) * 100}%`, minHeight: "4px" }}
                  />
                  <span className="text-xs text-muted-foreground mt-2">{d.month}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Bookings by Type */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Bookings by Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookingsByType.map((type) => (
                <div key={type.name} className="flex items-center gap-4">
                  <div className="flex items-center gap-3 w-32">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                    <span className="text-sm font-medium">{type.name}</span>
                  </div>
                  <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${type.value}%`, backgroundColor: type.color }}
                    />
                  </div>
                  <span className="text-sm font-medium w-16 text-right">{type.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Photographer Utilization */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Photographer Utilization
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {photographerUtilization.map((p) => (
                <div key={p.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{p.name}</span>
                    <span className="text-sm font-medium">{p.utilization}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${p.utilization}%`, backgroundColor: p.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conversion Funnel */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Booking Conversion Funnel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {funnelData.map((stage, i) => (
                <div key={stage.stage} className="relative">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-medium w-32">{stage.stage}</span>
                    <div className="flex-1 h-8 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full flex items-center justify-end pr-2 text-xs font-medium text-white"
                        style={{ 
                          width: `${(stage.value / funnelData[0].value) * 100}%`,
                          backgroundColor: stage.color 
                        }}
                      >
                        {stage.value.toLocaleString()}
                      </div>
                    </div>
                    <span className="text-sm font-medium w-16 text-right">
                      {((stage.value / funnelData[0].value) * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Packages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Top Packages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPackages.map((pkg, i) => (
                <div key={pkg.name} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-muted-foreground">{i + 1}</span>
                    <div>
                      <p className="font-medium">{pkg.name}</p>
                      <p className="text-sm text-muted-foreground">{pkg.bookings} bookings</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${pkg.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Referral Sources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Referral Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {referralSources.map((ref) => (
                <div key={ref.source} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{ref.percentage}%</span>
                    </div>
                    <span className="font-medium">{ref.source}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{ref.count}</p>
                    <p className="text-sm text-muted-foreground">referrals</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Need to import useState
import { useState } from "react";