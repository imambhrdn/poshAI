"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { GalleryGrid } from '@/components/gallery/gallery-grid';
import { ImageModal } from '@/components/gallery/image-modal';
import { GalleryManagement } from '@/components/gallery/gallery-management';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Plus,
  Upload,
  FolderOpen,
  Heart,
  Archive,
  BarChart3,
  Settings,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import { PlushieGeneration, GalleryFilter } from '@/types/plushie';
import { mockGenerations, mockStatistics, getRandomGenerations } from '@/lib/mock-data';

interface GalleryPageClientProps {
  userId: string;
}

export function GalleryPageClient({ userId }: GalleryPageClientProps) {
  const [generations, setGenerations] = useState<PlushieGeneration[]>([]);
  const [filteredGenerations, setFilteredGenerations] = useState<PlushieGeneration[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedGeneration, setSelectedGeneration] = useState<PlushieGeneration | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentModalIndex, setCurrentModalIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<GalleryFilter>({
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });

  // Load mock data on component mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setGenerations(mockGenerations.powerUser);
      } catch (error) {
        console.error('Failed to load gallery:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userId]);

  // Filter generations based on active tab and filter
  useEffect(() => {
    let filtered = [...generations];

    // Apply tab-specific filtering
    switch (activeTab) {
      case 'completed':
        filtered = filtered.filter(g => g.status === 'completed');
        break;
      case 'processing':
        filtered = filtered.filter(g => ['processing', 'generating', 'uploading'].includes(g.status));
        break;
      case 'favorites':
        // In a real app, this would filter based on user favorites
        filtered = filtered.slice(0, 5);
        break;
      case 'archived':
        filtered = []; // No archived items in mock data
        break;
    }

    // Apply additional filter from GalleryGrid
    filteredGenerations;
  }, [generations, activeTab, filteredGenerations]);

  const handleFilterChange = useCallback((newFilter: GalleryFilter) => {
    setFilter(newFilter);
  }, []);

  const handleGenerationSelect = useCallback((generation: PlushieGeneration) => {
    const index = generations.findIndex(g => g.id === generation.id);
    setCurrentModalIndex(index);
    setSelectedGeneration(generation);
    setIsModalOpen(true);
  }, [generations]);

  const handleModalNavigate = useCallback((index: number) => {
    if (index >= 0 && index < generations.length) {
      setCurrentModalIndex(index);
      setSelectedGeneration(generations[index]);
    }
  }, [generations]);

  const handleDownload = useCallback(async (generation: PlushieGeneration, type: 'original' | 'plushie') => {
    // Mock download functionality
    const url = type === 'original' ? generation.originalImageUrl : generation.plushieImageUrl;
    if (url) {
      const link = document.createElement('a');
      link.href = url;
      link.download = `${generation.metadata.originalFileName.replace(/\.[^/.]+$/, '')}_${type}.jpg`;
      link.click();
    }
  }, []);

  const handleDelete = useCallback(async (ids: string[]) => {
    // Mock delete functionality
    setGenerations(prev => prev.filter(g => !ids.includes(g.id)));
    setSelectedIds(new Set());
  }, []);

  const handleArchive = useCallback(async (ids: string[], archive: boolean) => {
    // Mock archive functionality
    console.log('Archive', ids, archive);
    setSelectedIds(new Set());
  }, []);

  const handleShare = useCallback(async (ids: string[]) => {
    // Mock share functionality
    console.log('Share', ids);
    if (ids.length === 1) {
      const generation = generations.find(g => g.id === ids[0]);
      if (generation) {
        navigator.clipboard.writeText(window.location.origin + '/gallery/' + generation.id);
      }
    }
  }, [generations]);

  const handleAddToFavorites = useCallback(async (ids: string[]) => {
    // Mock favorites functionality
    console.log('Add to favorites', ids);
    setSelectedIds(new Set());
  }, []);

  const handleCreateCollection = useCallback(async (name: string, ids: string[]) => {
    // Mock collection creation
    console.log('Create collection', name, ids);
    setSelectedIds(new Set());
  }, []);

  const handleRegenerate = useCallback(async (generation: PlushieGeneration) => {
    // Mock regenerate functionality
    console.log('Regenerate', generation.id);
  }, []);

  const handleBatchAction = useCallback(async (action: string, ids: string[]) => {
    // Mock batch actions
    console.log('Batch action', action, ids);
    switch (action) {
      case 'delete':
        await handleDelete(ids);
        break;
      case 'export':
        console.log('Export ZIP', ids);
        break;
      case 'regenerate':
        console.log('Regenerate all', ids);
        break;
      default:
        console.log('Unknown action', action);
    }
  }, [handleDelete]);

  const refreshGallery = useCallback(() => {
    setLoading(true);
    // Simulate refresh with new random data
    setTimeout(() => {
      setGenerations(getRandomGenerations(25, userId));
      setLoading(false);
    }, 1000);
  }, [userId]);

  const stats = {
    total: generations.length,
    completed: generations.filter(g => g.status === 'completed').length,
    processing: generations.filter(g => ['processing', 'generating', 'uploading'].includes(g.status)).length,
    failed: generations.filter(g => g.status === 'failed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Gallery</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1 className="text-3xl font-bold mt-2">My Gallery</h1>
          <p className="text-muted-foreground">
            Manage and view your plushie generations
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={refreshGallery} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button asChild>
            <Link href="/dashboard">
              <Plus className="h-4 w-4 mr-2" />
              New Generation
            </Link>
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <FolderOpen className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-green-600 rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Processing</p>
                <p className="text-2xl font-bold text-blue-600">{stats.processing}</p>
              </div>
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Failed</p>
                <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
              </div>
              <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-red-600 rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gallery Management */}
      <GalleryManagement
        generations={generations}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onDelete={handleDelete}
        onArchive={handleArchive}
        onDownload={async (ids) => {
          // Mock batch download
          for (const id of ids) {
            const generation = generations.find(g => g.id === id);
            if (generation) {
              await handleDownload(generation, 'plushie');
            }
          }
        }}
        onShare={handleShare}
        onAddToFavorites={handleAddToFavorites}
        onCreateCollection={handleCreateCollection}
      />

      {/* Gallery Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" className="flex items-center gap-2">
            All
            <Badge variant="secondary">{stats.total}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2">
            Completed
            <Badge variant="secondary">{stats.completed}</Badge>
          </TabsTrigger>
          <TabsTrigger value="processing" className="flex items-center gap-2">
            Processing
            <Badge variant="secondary">{stats.processing}</Badge>
          </TabsTrigger>
          <TabsTrigger value="favorites" className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            Favorites
          </TabsTrigger>
          <TabsTrigger value="archived" className="flex items-center gap-2">
            <Archive className="h-4 w-4" />
            Archived
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <GalleryGrid
            generations={filteredGenerations}
            loading={loading}
            onFilterChange={handleFilterChange}
            onGenerationSelect={handleGenerationSelect}
          />
        </TabsContent>
      </Tabs>

      {/* Image Modal */}
      <ImageModal
        generation={selectedGeneration}
        generations={generations}
        currentIndex={currentModalIndex}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onNavigate={handleModalNavigate}
        onDownload={handleDownload}
        onDelete={async (gen) => await handleDelete([gen.id])}
        onShare={async (gen) => await handleShare([gen.id])}
        onRegenerate={handleRegenerate}
        onFavorite={async (gen) => await handleAddToFavorites([gen.id])}
      />
    </div>
  );
}