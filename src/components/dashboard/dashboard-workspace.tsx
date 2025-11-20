"use client";

import { useState, useCallback } from "react";
import { DashboardHeader } from "./dashboard-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UploadZone } from "@/components/plushie/upload-zone";
import { StyleSelector } from "@/components/plushie/style-selector";
import { ProgressStepper } from "@/components/plushie/progress-stepper";
import { ImageComparison } from "./image-comparison";
import {
  Upload,
  Sparkles,
  History,
  BarChart3,
  Settings,
  Home,
  Plus,
  Zap,
  TrendingUp,
  Clock,
  Star,
  Download,
  Share2,
  Image as ImageIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PlushieStyle, PlushieSize, DetailLevel, QualityLevel, CustomizationOptions, GenerationProgress } from "@/types/plushie";

// Utility function outside component to avoid React purity issues
const formatTimeAgo = (date: Date): string => {
  const minutes = Math.floor((Date.now() - date.getTime()) / 1000 / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

interface DashboardWorkspaceProps {
  userStats?: {
    totalGenerations: number;
    thisMonthGenerations: number;
    storageUsed: number;
    storageLimit: number;
  };
}

const mockGenerations = [
  {
    id: "1",
    originalUrl: "/api/placeholder/400/400",
    plushieUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=gen1",
    fileName: "dog-photo.jpg",
    style: "cute-anime" as PlushieStyle,
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    status: "completed" as const
  },
  {
    id: "2",
    originalUrl: "/api/placeholder/400/400",
    plushieUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=gen2",
    fileName: "self-portrait.png",
    style: "realistic" as PlushieStyle,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: "completed" as const
  },
  {
    id: "3",
    originalUrl: "/api/placeholder/400/400",
    plushieUrl: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=gen3",
    fileName: "character-design.jpg",
    style: "chibi" as PlushieStyle,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    status: "completed" as const
  }
];

export function DashboardWorkspace({ userStats }: DashboardWorkspaceProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [workspaceState, setWorkspaceState] = useState<'idle' | 'uploading' | 'configuring' | 'generating' | 'complete'>('idle');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<PlushieStyle>('cute-anime');
  const [selectedSize, setSelectedSize] = useState<PlushieSize>('medium');
  const [detailLevel, setDetailLevel] = useState<DetailLevel>('detailed');
  const [qualityLevel, setQualityLevel] = useState<QualityLevel>('premium');
  const [customization, setCustomization] = useState<CustomizationOptions>({
    addAccessories: false,
    clothingStyle: 'none',
    backgroundRemoval: true,
    qualityLevel: 'premium',
  });

  const handleFileSelect = useCallback((files: File[]) => {
    if (files.length > 0) {
      setSelectedFile(files[0]);
      setWorkspaceState('configuring');
    }
  }, []);

  const startGeneration = useCallback(() => {
    setWorkspaceState('generating');
    // Mock generation
    setTimeout(() => {
      setWorkspaceState('complete');
    }, 3000);
  }, []);

  const resetWorkspace = useCallback(() => {
    setWorkspaceState('idle');
    setSelectedFile(null);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userStats={userStats}
      />

      <div className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold mb-1">
                  {userStats?.totalGenerations || 0}
                </h3>
                <p className="text-sm text-muted-foreground">Total Generations</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold mb-1">
                  {userStats?.thisMonthGenerations || 0}
                </h3>
                <p className="text-sm text-muted-foreground">This Month</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary">Premium</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-1">4.9★</h3>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </Card>
            </div>

            {/* Recent generations */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Recent Generations</h3>
                <Button variant="outline" size="sm" onClick={() => setActiveTab("gallery")}>
                  View All
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockGenerations.map((generation) => (
                  <Card key={generation.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square relative bg-muted">
                      <img
                        src={generation.plushieUrl}
                        alt="Plushie design"
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 right-2 capitalize">
                        {generation.style}
                      </Badge>
                    </div>
                    <div className="p-4">
                      <h4 className="font-medium mb-1 truncate">{generation.fileName}</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {formatTimeAgo(generation.createdAt)}
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <ImageIcon className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Download className="w-4 h-4 mr-1" />
                          Save
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Create Tab */}
          <TabsContent value="create" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              {workspaceState === 'idle' && (
                <Card className="p-8">
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                      <Plus className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Create New Plushie Design</h3>
                      <p className="text-muted-foreground">
                        Upload an image and customize your plushie style
                      </p>
                    </div>

                    <UploadZone
                      onFilesSelected={handleFileSelect}
                      maxFiles={1}
                      maxSize={10}
                      className="min-h-[300px]"
                    />
                  </div>
                </Card>
              )}

              {workspaceState === 'configuring' && selectedFile && (
                <div className="space-y-6">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">Selected File</h3>
                        <p className="text-sm text-muted-foreground">{selectedFile.name}</p>
                      </div>
                      <Button variant="outline" onClick={resetWorkspace}>
                        Change
                      </Button>
                    </div>
                  </Card>

                  <StyleSelector
                    selectedStyle={selectedStyle}
                    selectedSize={selectedSize}
                    detailLevel={detailLevel}
                    qualityLevel={qualityLevel}
                    customization={customization}
                    onStyleChange={setSelectedStyle}
                    onSizeChange={setSelectedSize}
                    onDetailLevelChange={setDetailLevel}
                    onQualityLevelChange={setQualityLevel}
                    onCustomizationChange={setCustomization}
                  />

                  <div className="flex justify-center">
                    <Button
                      size="lg"
                      onClick={startGeneration}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 gap-2"
                    >
                      <Sparkles className="w-5 h-5" />
                      Generate Plushie
                    </Button>
                  </div>
                </div>
              )}

              {workspaceState === 'generating' && (
                <ProgressStepper
                  progress={{
                    stage: 'generating',
                    progress: 75,
                    message: 'Creating your plushie design...',
                    estimatedTimeRemaining: 45
                  }}
                  onCancel={resetWorkspace}
                />
              )}

              {workspaceState === 'complete' && (
                <div className="space-y-6">
                  <Card className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
                      <Sparkles className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Generation Complete!</h3>
                    <p className="text-muted-foreground mb-6">
                      Your {selectedStyle} plushie design is ready
                    </p>
                    <div className="flex gap-3 justify-center">
                      <Button variant="outline" onClick={resetWorkspace}>
                        Create Another
                      </Button>
                      <Button onClick={() => setActiveTab("gallery")}>
                        View in Gallery
                      </Button>
                    </div>
                  </Card>

                  <ImageComparison
                    originalUrl="/api/placeholder/400/400"
                    plushieUrl="https://api.dicebear.com/7.x/bottts/svg?seed=new-gen"
                    originalFileName={selectedFile?.name}
                    style={selectedStyle}
                    generationTime={2500}
                  />
                </div>
              )}
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Generation History</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    Export All
                  </Button>
                  <Button size="sm">
                    <Upload className="w-4 h-4 mr-1" />
                    New Generation
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...mockGenerations, ...mockGenerations].map((generation, index) => (
                  <Card key={`${generation.id}-${index}`} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-square relative bg-muted">
                      <img
                        src={generation.plushieUrl}
                        alt="Plushie design"
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 right-2 capitalize">
                        {generation.style}
                      </Badge>
                    </div>
                    <div className="p-4">
                      <h4 className="font-medium mb-1 truncate">{generation.fileName}</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        {formatTimeAgo(generation.createdAt)}
                      </p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <ImageIcon className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Download className="w-4 h-4 mr-1" />
                          Save
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Usage Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Images</span>
                    <span className="font-medium">{userStats?.totalGenerations || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Storage Used</span>
                    <span className="font-medium">
                      {userStats ? `${(userStats.storageUsed / 1024 / 1024).toFixed(1)} MB` : '0 MB'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Avg. Generation Time</span>
                    <span className="font-medium">45s</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Popular Styles</h3>
                <div className="space-y-3">
                  {['Cute Anime', 'Realistic', 'Chibi'].map((style, index) => (
                    <div key={style} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{style}</span>
                      <span className="font-medium">{Math.max(0, 10 - index * 2)}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Monthly Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">This Month</span>
                    <span className="font-medium">{userStats?.thisMonthGenerations || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Last Month</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Change</span>
                    <span className="font-medium text-green-500">+25%</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Quality Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Average Rating</span>
                    <span className="font-medium flex items-center gap-1">
                      4.9 <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-medium">99.2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Re-generations</span>
                    <span className="font-medium">3</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="max-w-2xl">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Account Settings</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="text-sm text-muted-foreground">Receive updates about your generations</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Export Settings</h4>
                      <p className="text-sm text-muted-foreground">Default download format and quality</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">API Access</h4>
                      <p className="text-sm text-muted-foreground">Generate API key for programmatic access</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}