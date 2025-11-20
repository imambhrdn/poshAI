"use client";

import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  Plus,
  Upload,
  History,
  Settings,
  User,
  LogOut,
  Bell,
  Sparkles,
  BarChart3,
  Home,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  userStats?: {
    totalGenerations: number;
    thisMonthGenerations: number;
    storageUsed: number;
    storageLimit: number;
  };
}

export function DashboardHeader({ activeTab = "overview", onTabChange, userStats }: DashboardHeaderProps) {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      id: "overview",
      label: "Overview",
      icon: Home,
      description: "Dashboard overview and stats"
    },
    {
      id: "create",
      label: "Create",
      icon: Plus,
      description: "Create new plushie designs"
    },
    {
      id: "gallery",
      label: "Gallery",
      icon: History,
      description: "View your generation history"
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      description: "View usage statistics"
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      description: "Account and app preferences"
    }
  ];

  const quickActions = [
    {
      label: "New Generation",
      icon: Upload,
      onClick: () => onTabChange?.("create"),
      variant: "default" as const
    },
    {
      label: "View Gallery",
      icon: History,
      onClick: () => onTabChange?.("gallery"),
      variant: "outline" as const
    }
  ];

  const formatStorageSize = (bytes: number): string => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const storagePercentage = userStats ? (userStats.storageUsed / userStats.storageLimit) * 100 : 0;

  return (
    <div className="bg-background border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center gap-4">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-lg">PoshAI</span>
            </div>

            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={activeTab === item.id ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => onTabChange?.(item.id)}
                    className="gap-2"
                  >
                    <IconComponent className="w-4 h-4" />
                    {item.label}
                  </Button>
                );
              })}
            </nav>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-3">
            {/* Quick actions (desktop) */}
            <div className="hidden lg:flex items-center gap-2">
              {quickActions.map((action, index) => {
                const IconComponent = action.icon;
                return (
                  <Button
                    key={index}
                    variant={action.variant}
                    size="sm"
                    onClick={action.onClick}
                    className="gap-2"
                  >
                    <IconComponent className="w-4 h-4" />
                    {action.label}
                  </Button>
                );
              })}
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full" />
            </Button>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={session?.user.image || ""} alt={session?.user.name || ""} />
                    <AvatarFallback>
                      {session?.user.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{session?.user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session?.user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* User stats bar */}
        {userStats && (
          <div className="border-t py-3">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Generations:</span>
                <Badge variant="secondary">{userStats.totalGenerations} total</Badge>
                <Badge variant="outline">+{userStats.thisMonthGenerations} this month</Badge>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Storage:</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300"
                      style={{ width: `${Math.min(storagePercentage, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatStorageSize(userStats.storageUsed)} / {formatStorageSize(userStats.storageLimit)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile navigation menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="grid grid-cols-2 gap-2">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={activeTab === item.id ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => {
                      onTabChange?.(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="flex-col gap-1 h-auto py-3"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="text-xs">{item.label}</span>
                  </Button>
                );
              })}
            </nav>

            {/* Mobile quick actions */}
            <div className="flex gap-2 mt-4">
              {quickActions.map((action, index) => {
                const IconComponent = action.icon;
                return (
                  <Button
                    key={index}
                    variant={action.variant}
                    size="sm"
                    onClick={action.onClick}
                    className="flex-1 gap-2"
                  >
                    <IconComponent className="w-4 h-4" />
                    {action.label}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}