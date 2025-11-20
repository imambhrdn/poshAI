"use client";

import React, { useState, useCallback, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Download,
  Share2,
  RefreshCw,
  Trash2,
  ArrowLeft,
  ArrowRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Eye,
  EyeOff,
  Copy,
  Heart,
  MoreHorizontal
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PlushieGeneration } from '@/types/plushie';

interface ImageModalProps {
  generation: PlushieGeneration | null;
  generations: PlushieGeneration[];
  currentIndex: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate?: (index: number) => void;
  onDownload?: (generation: PlushieGeneration, type: 'original' | 'plushie') => void;
  onDelete?: (generation: PlushieGeneration) => void;
  onRegenerate?: (generation: PlushieGeneration) => void;
  onShare?: (generation: PlushieGeneration) => void;
  onFavorite?: (generation: PlushieGeneration) => void;
}

export function ImageModal({
  generation,
  generations,
  currentIndex,
  open,
  onOpenChange,
  onNavigate,
  onDownload,
  onDelete,
  onRegenerate,
  onShare,
  onFavorite
}: ImageModalProps) {
  const [showBefore, setShowBefore] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentImage = showBefore ? generation?.originalImageUrl : generation?.plushieImageUrl;
  const hasBothImages = generation?.originalImageUrl && generation?.plushieImageUrl;
  const canNavigate = generations.length > 1;

  // Reset zoom and rotation when generation changes
  useEffect(() => {
    setZoomLevel(1);
    setRotation(0);
  }, [generation]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;

      switch (e.key) {
        case 'Escape':
          onOpenChange(false);
          break;
        case 'ArrowLeft':
          if (canNavigate && currentIndex > 0) {
            onNavigate?.(currentIndex - 1);
          }
          break;
        case 'ArrowRight':
          if (canNavigate && currentIndex < generations.length - 1) {
            onNavigate?.(currentIndex + 1);
          }
          break;
        case ' ':
          e.preventDefault();
          if (hasBothImages) {
            setShowBefore(!showBefore);
          }
          break;
        case '+':
        case '=':
          setZoomLevel(prev => Math.min(prev + 0.25, 3));
          break;
        case '-':
        case '_':
          setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
          break;
        case 'r':
          setRotation(prev => (prev + 90) % 360);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, canNavigate, currentIndex, generations.length, hasBothImages, showBefore, onNavigate, onOpenChange]);

  const handleZoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  }, []);

  const handleRotate = useCallback(() => {
    setRotation(prev => (prev + 90) % 360);
  }, []);

  const handleReset = useCallback(() => {
    setZoomLevel(1);
    setRotation(0);
  }, []);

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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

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

  if (!generation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl w-full h-[90vh] p-0 overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <DialogHeader className="p-6 pb-4 border-b">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <DialogTitle className="text-lg font-semibold truncate">
                  {generation.metadata.originalFileName}
                </DialogTitle>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline">
                    {generation.style.replace('-', ' ')}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`border-${getStatusColor(generation.status).replace('bg-', '').split('-')[0]}-500`}
                  >
                    {generation.status}
                  </Badge>
                  <Badge variant="secondary">
                    {formatFileSize(generation.metadata.fileSize)}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Actions */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onDownload?.(generation, 'original')}>
                      <Download className="h-4 w-4 mr-2" />
                      Download Original
                    </DropdownMenuItem>
                    {generation.plushieImageUrl && (
                      <DropdownMenuItem onClick={() => onDownload?.(generation, 'plushie')}>
                        <Download className="h-4 w-4 mr-2" />
                        Download Plushie
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => onShare?.(generation)}>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onFavorite?.(generation)}>
                      <Heart className="h-4 w-4 mr-2" />
                      Add to Favorites
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onRegenerate?.(generation)}>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Regenerate
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete?.(generation)}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          {/* Main Content */}
          <div className="flex flex-1 overflow-hidden">
            {/* Image Viewer */}
            <div className="flex-1 relative bg-black/10 flex items-center justify-center p-4">
              {/* Navigation Controls */}
              {canNavigate && (
                <>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white rounded-full p-2"
                    disabled={currentIndex === 0}
                    onClick={() => onNavigate?.(currentIndex - 1)}
                  >
                    <ArrowLeft className="h-6 w-6" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white rounded-full p-2"
                    disabled={currentIndex === generations.length - 1}
                    onClick={() => onNavigate?.(currentIndex + 1)}
                  >
                    <ArrowRight className="h-6 w-6" />
                  </Button>
                </>
              )}

              {/* Image Controls */}
              <div className="absolute top-2 left-2 flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/20 hover:bg-black/40 text-white"
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 0.5}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/20 hover:bg-black/40 text-white"
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 3}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/20 hover:bg-black/40 text-white"
                  onClick={handleRotate}
                >
                  <RotateCw className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-black/20 hover:bg-black/40 text-white"
                  onClick={handleReset}
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>

              {/* Before/After Toggle */}
              {hasBothImages && (
                <div className="absolute top-2 right-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-black/20 hover:bg-black/40 text-white"
                    onClick={() => setShowBefore(!showBefore)}
                  >
                    {showBefore ? (
                      <>
                        <Eye className="h-4 w-4 mr-2" />
                        Original
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-4 w-4 mr-2" />
                        Plushie
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Image */}
              <div className="relative max-w-full max-h-full overflow-hidden">
                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={showBefore ? "Original image" : "Generated plushie"}
                    className="max-w-full max-h-full object-contain transition-transform duration-200"
                    style={{
                      transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
                    }}
                    draggable={false}
                  />
                ) : (
                  <div className="flex items-center justify-center w-64 h-64 bg-muted rounded-lg">
                    <div className="text-center">
                      <div className={`w-8 h-8 rounded-full ${getStatusColor(generation.status)} animate-pulse mx-auto mb-2`} />
                      <p className="text-muted-foreground">Processing...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Zoom Indicator */}
              {zoomLevel !== 1 && (
                <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {Math.round(zoomLevel * 100)}%
                </div>
              )}
            </div>

            {/* Details Sidebar */}
            <div className="w-80 border-l bg-background p-6 overflow-y-auto">
              <h3 className="text-lg font-semibold mb-4">Details</h3>

              {/* Status and Timing */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <div className="mt-1">
                    <Badge
                      variant="outline"
                      className={`border-${getStatusColor(generation.status).replace('bg-', '').split('-')[0]}-500`}
                    >
                      {generation.status}
                    </Badge>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Created</label>
                  <p className="text-sm">{formatDate(generation.createdAt)}</p>
                </div>

                {generation.completedAt && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Completed</label>
                    <p className="text-sm">{formatDate(generation.completedAt)}</p>
                  </div>
                )}

                {generation.metadata.processingTime && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Processing Time</label>
                    <p className="text-sm">{generation.metadata.processingTime} seconds</p>
                  </div>
                )}
              </div>

              <Separator className="my-6" />

              {/* Style and Settings */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Style</label>
                  <p className="text-sm capitalize">{generation.style.replace('-', ' ')}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Size</label>
                  <p className="text-sm capitalize">{generation.settings.size}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Detail Level</label>
                  <p className="text-sm capitalize">{generation.settings.details}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Quality</label>
                  <p className="text-sm capitalize">{generation.settings.customization.qualityLevel}</p>
                </div>
              </div>

              <Separator className="my-6" />

              {/* File Information */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Original Filename</label>
                  <p className="text-sm truncate">{generation.metadata.originalFileName}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">File Size</label>
                  <p className="text-sm">{formatFileSize(generation.metadata.fileSize)}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Dimensions</label>
                  <p className="text-sm">
                    {generation.metadata.dimensions.width} × {generation.metadata.dimensions.height}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Generation ID</label>
                  <p className="text-sm font-mono truncate">{generation.metadata.generationId}</p>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Quick Actions */}
              <div className="space-y-2">
                <Button
                  className="w-full"
                  onClick={() => onDownload?.(generation, 'plushie')}
                  disabled={!generation.plushieImageUrl}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Plushie
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => onShare?.(generation)}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => onRegenerate?.(generation)}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Regenerate
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}