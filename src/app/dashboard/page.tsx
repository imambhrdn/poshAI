"use client";

import { useSession } from "@/lib/auth-client";
import { DashboardWorkspace } from "@/components/dashboard/dashboard-workspace";
import { Lock } from "lucide-react";
import { UserProfile } from "@/components/auth/user-profile";

export default function DashboardPage() {
  const { data: session, isPending } = useSession();

  // Mock user stats - in a real app, this would come from an API
  const mockUserStats = {
    totalGenerations: 24,
    thisMonthGenerations: 8,
    storageUsed: 156 * 1024 * 1024, // 156MB
    storageLimit: 1024 * 1024 * 1024, // 1GB
  };

  if (isPending) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
              <Lock className="w-10 h-10 text-muted-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard Access Required</h1>
              <p className="text-muted-foreground mb-6">
                Please sign in to access your PoshAI dashboard and manage your plushie generations.
              </p>
            </div>
            <UserProfile />
          </div>
        </div>
      </div>
    );
  }

  return <DashboardWorkspace userStats={mockUserStats} />;
}