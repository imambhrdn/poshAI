"use client";

import React, { useState, useMemo, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Filter,
  Grid3X3,
  List,
  SortAsc,
  SortDesc,
  X
} from 'lucide-react';
import { PlushieGeneration, GalleryFilter } from '@/types/plushie';

interface GalleryGridProps {
  generations: PlushieGeneration[];
  loading?: boolean;
  onFilterChange?: (filter: GalleryFilter) => void;
  onGenerationSelect?: (generation: PlushieGeneration) => void;
  className?: string;
}

export function GalleryGrid({
  generations,
  loading = false,
  onFilterChange,
  onGenerationSelect,
  className
}: GalleryGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<GalleryFilter>({
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });

  // Get unique values for filter options
  const uniqueStyles = useMemo(() => {
    const styles = new Set(generations.map(g => g.style));
    return Array.from(styles);
  }, [generations]);

  const uniqueStatuses = useMemo(() => {
    const statuses = new Set(generations.map(g => g.status));
    return Array.from(statuses);
  }, [generations]);

  // Filter and sort generations
  const filteredGenerations = useMemo(() => {
    let filtered = generations.filter(gen => {
      // Search filter
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        return (
          gen.metadata.originalFileName.toLowerCase().includes(searchLower) ||
          gen.style.toLowerCase().includes(searchLower) ||
          gen.status.toLowerCase().includes(searchLower)
        );
      }

      // Status filter
      if (filter.status && filter.status.length > 0) {
        if (!filter.status.includes(gen.status)) return false;
      }

      // Style filter
      if (filter.style && filter.style.length > 0) {
        if (!filter.style.includes(gen.style)) return false;
      }

      // Date range filter
      if (filter.dateRange) {
        const genDate = new Date(gen.createdAt);
        if (genDate < filter.dateRange.start || genDate > filter.dateRange.end) {
          return false;
        }
      }

      return true;
    });

    // Sort
    if (filter.sortBy) {
      filtered.sort((a, b) => {
        let aValue: any = filter.sortBy === 'fileSize' ? a.metadata.fileSize : a[filter.sortBy!];
        let bValue: any = filter.sortBy === 'fileSize' ? b.metadata.fileSize : b[filter.sortBy!];

        if (aValue instanceof Date) aValue = aValue.getTime();
        if (bValue instanceof Date) bValue = bValue.getTime();

        if (filter.sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

    return filtered;
  }, [generations, searchQuery, filter]);

  // Handle filter changes
  const updateFilter = useCallback((newFilter: Partial<GalleryFilter>) => {
    const updatedFilter = { ...filter, ...newFilter };
    setFilter(updatedFilter);
    onFilterChange?.(updatedFilter);
  }, [filter, onFilterChange]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    const clearedFilter: GalleryFilter = {
      sortBy: 'createdAt',
      sortOrder: 'desc'
    };
    setFilter(clearedFilter);
    setSearchQuery('');
    onFilterChange?.(clearedFilter);
  }, [onFilterChange]);

  const hasActiveFilters = searchQuery || filter.status?.length || filter.style?.length || filter.dateRange;

  if (loading) {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-muted rounded-lg h-64"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by filename, style, or status..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-4 items-center">
          {/* Status Filter */}
          <Select
            value={filter.status?.[0] || ''}
            onValueChange={(value) =>
              updateFilter({ status: value ? [value as any] : undefined })
            }
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Statuses</SelectItem>
              {uniqueStatuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Style Filter */}
          <Select
            value={filter.style?.[0] || ''}
            onValueChange={(value) =>
              updateFilter({ style: value ? [value as any] : undefined })
            }
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Styles</SelectItem>
              {uniqueStyles.map((style) => (
                <SelectItem key={style} value={style}>
                  {style.charAt(0).toUpperCase() + style.slice(1).replace('-', ' ')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <SortAsc className="h-4 w-4 mr-2" />
                Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => updateFilter({ sortBy: 'createdAt', sortOrder: 'desc' })}>
                Newest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => updateFilter({ sortBy: 'createdAt', sortOrder: 'asc' })}>
                Oldest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => updateFilter({ sortBy: 'updatedAt', sortOrder: 'desc' })}>
                Recently Updated
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => updateFilter({ sortBy: 'fileSize', sortOrder: 'desc' })}>
                Largest File
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => updateFilter({ sortBy: 'fileSize', sortOrder: 'asc' })}>
                Smallest File
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* View Mode */}
          <div className="flex border rounded-md">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-muted-foreground"
            >
              <X className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredGenerations.length} of {generations.length} generations
        </p>
        {hasActiveFilters && (
          <div className="flex gap-2">
            {searchQuery && (
              <Badge variant="secondary" className="text-xs">
                Search: &quot;{searchQuery}&quot;
              </Badge>
            )}
            {filter.status?.map((status) => (
              <Badge key={status} variant="secondary" className="text-xs">
                Status: {status}
              </Badge>
            ))}
            {filter.style?.map((style) => (
              <Badge key={style} variant="secondary" className="text-xs">
                Style: {style}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Gallery Grid/List */}
      {filteredGenerations.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">No generations found</h3>
              <p className="text-muted-foreground mb-4">
                {hasActiveFilters
                  ? "Try adjusting your filters or search query"
                  : "Start by uploading your first image to create a plushie!"
                }
              </p>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className={
          viewMode === 'grid'
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "space-y-4"
        }>
          {filteredGenerations.map((generation) => (
            <GenerationCard
              key={generation.id}
              generation={generation}
              viewMode={viewMode}
              onClick={() => onGenerationSelect?.(generation)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface GenerationCardProps {
  generation: PlushieGeneration;
  viewMode: 'grid' | 'list';
  onClick?: () => void;
}

function GenerationCard({ generation, viewMode, onClick }: GenerationCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'processing':
      case 'generating': return 'bg-blue-500';
      case 'failed': return 'bg-red-500';
      case 'cancelled': return 'bg-gray-500';
      default: return 'bg-yellow-500';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  if (viewMode === 'list') {
    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            {/* Thumbnail */}
            <div className="relative w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
              {generation.plushieImageUrl ? (
                <img
                  src={generation.plushieImageUrl}
                  alt="Generated plushie"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(generation.status)} animate-pulse`} />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium truncate">{generation.metadata.originalFileName}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {generation.style.replace('-', ' ')}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs border-${getStatusColor(generation.status).replace('bg-', '').split('-')[0]}-500`}
                >
                  {generation.status}
                </Badge>
              </div>
            </div>

            {/* Meta */}
            <div className="text-right text-sm text-muted-foreground">
              <div>{formatFileSize(generation.metadata.fileSize)}</div>
              <div>{formatDate(generation.createdAt)}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 group overflow-hidden" onClick={onClick}>
      <div className="relative aspect-square bg-muted">
        {generation.plushieImageUrl ? (
          <img
            src={generation.plushieImageUrl}
            alt="Generated plushie"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className={`w-8 h-8 rounded-full ${getStatusColor(generation.status)} animate-pulse`} />
          </div>
        )}

        {/* Status Badge */}
        <div className="absolute top-2 right-2">
          <Badge
            variant="secondary"
            className="bg-black/70 text-white text-xs backdrop-blur-sm"
          >
            {generation.status}
          </Badge>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-sm font-medium mb-1">View Details</div>
            <div className="text-xs opacity-90">{generation.metadata.originalFileName}</div>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="font-medium text-sm mb-2 truncate">{generation.metadata.originalFileName}</h3>
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {generation.style.replace('-', ' ')}
          </Badge>
          <div className="text-xs text-muted-foreground">
            {formatDate(generation.createdAt)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}