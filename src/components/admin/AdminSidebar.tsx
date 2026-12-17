"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronRight, ChevronLeft, User, Settings, LogOut } from "lucide-react";

interface NavigationItem {
  href: string;
  label: string;
  icon: React.ReactNode | React.ComponentType<{ className?: string }> | string;
}

function renderIcon(icon: React.ReactNode | React.ComponentType<{ className?: string }> | string, className?: string) {
  if (typeof icon === "string") {
    return <span className={`text-xl ${className || ""}`} aria-hidden="true">{icon}</span>;
  } else if (React.isValidElement(icon)) {
    // It's already a React element, render it with the className applied
    return <span className={className}>{icon}</span>;
  } else if (typeof icon === "function" || (icon && typeof icon === "object" && "$$typeof" in icon)) {
    // It's a component function or forwardRef component (like lucide icons)
    // For lucide icons, they accept className as a prop, so we can pass it
    const IconComponent = icon as React.ComponentType<{ className?: string }>;
    return <IconComponent className={className || "h-5 w-5"} aria-hidden="true" />;
  } else {
    return <span className={`h-5 w-5 ${className || ""}`} aria-hidden="true">{icon}</span>;
  }
}

interface AdminSidebarProps {
  navigation: NavigationItem[];
  collapsed: boolean;
  onToggleCollapse: () => void;
  user: {
    name: string;
    email: string;
    avatar?: string;
    role: string;
  };
  className?: string;
}

export function AdminSidebar({ navigation, collapsed, onToggleCollapse, user, className }: AdminSidebarProps) {
  return (
    <div className={cn("flex flex-col h-full", className)}>
      {/* Logo / Brand */}
      <div className={cn(
        "flex items-center justify-between h-16 px-4 border-b transition-all duration-300",
        collapsed && "justify-center px-0"
      )}>
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-lg">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-lg">Studio Admin</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1">
        <nav className="px-2 py-3 space-y-1" role="navigation" aria-label="Main navigation">
          {navigation.map((item) => {
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  "group",
                  collapsed && "justify-center px-0"
                )}
              >
                {renderIcon(item.icon, "text-muted-foreground group-hover:text-foreground transition-colors")}
                {!collapsed && <span className="truncate">{item.label}</span>}
              </a>
            );
          })}
        </nav>
      </ScrollArea>

      {/* User Section */}
      <div className={cn("border-t p-3", collapsed && "px-0")}>
        {!collapsed && (
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatar || undefined} />
              <AvatarFallback>{user.name?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-1"
            asChild
            aria-label={collapsed ? "User menu" : "Profile"}
          >
            <a href="/admin/profile">
              {collapsed ? <User className="h-5 w-5 mx-auto" /> : <User className="h-4 w-4" />}
            </a>
          </Button>
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              asChild
              aria-label="Settings"
            >
              <a href="/admin/settings">
                <Settings className="h-4 w-4" />
              </a>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-8 w-8", collapsed ? "flex-1" : "")}
            asChild
            aria-label="Sign out"
          >
            <a href="/api/auth/signout">
              <LogOut className={cn("h-4 w-4", collapsed ? "mx-auto" : "")} />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}