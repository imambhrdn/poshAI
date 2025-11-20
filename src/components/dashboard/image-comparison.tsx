"use client";

import { useState, useRef, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Move,
  Download,
  Share2,
  Maximize2,
  RotateCcw,
  Zap,
  Heart,
  Star,
  Copy,
  Eye
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageComparisonProps {
  originalUrl: string;
  plushieUrl: string;
  originalFileName?: string;
  style?: string;
  generationTime?: number;
  className?: string;
  onDownload?: () => void;
  onShare?: () => void;
}

export function ImageComparison({
  originalUrl,
  plushieUrl,
  originalFileName,
  style = "cute-anime",
  generationTime,
  className,
  onDownload,
  onShare
}: ImageComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [viewMode, setViewMode] = useState<'comparison' | 'original' | 'plushie'>('comparison');
  const [zoomLevel, setZoomLevel] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  }, [isDragging]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    handleMouseMove(e);
  }, [handleMouseMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  }, [isDragging]);

  const resetZoom = useCallback(() => {
    setZoomLevel(1);
  }, []);

  const zoomIn = useCallback(() => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  }, []);

  const formatGenerationTime = (ms: number): string => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  const copyImageUrl = useCallback((url: string) => {
    navigator.clipboard.writeText(url);
    // TODO: Show toast notification
  }, []);

  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Generation Result</h3>
                <p className="text-sm text-muted-foreground">
                  {originalFileName && `File: ${originalFileName}`}
                  {generationTime && ` • Generated in ${formatGenerationTime(generationTime)}`}
                </p>
              </div>
            </div>
            {style && (
              <Badge variant="secondary" className="capitalize">
                {style}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* View mode toggle */}
            <div className="flex items-center border rounded-lg">
              <Button
                variant={viewMode === 'comparison' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('comparison')}
                className="rounded-r-none border-r"
              >
                <Move className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'original' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('original')}
                className="rounded-none border-r"
              >
                Original
              </Button>
              <Button
                variant={viewMode === 'plushie' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('plushie')}
                className="rounded-l-none"
              >
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            {/* Zoom controls */}
            <div className="flex items-center gap-1 border rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={zoomOut}
                disabled={zoomLevel <= 0.5}
                className="rounded-r-none border-r"
              >
                −
              </Button>
              <span className="text-xs px-2 py-1 min-w-[3rem] text-center">
                {Math.round(zoomLevel * 100)}%
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={zoomIn}
                disabled={zoomLevel >= 3}
                className="rounded-l-none"
              >
                +
              </Button>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={resetZoom}
              disabled={zoomLevel === 1}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Image comparison area */}
      <div
        ref={containerRef}
        className="relative bg-muted overflow-hidden"
        style={{ height: '500px' }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s' }}
        >
          {viewMode === 'comparison' ? (
            <>
              {/* Original image (left side) */}
              <div
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={originalUrl}
                  alt="Original"
                  className="max-w-full max-h-full object-contain"
                />
                <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                  Original
                </div>
              </div>

              {/* Plushie image (right side) */}
              <div
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
              >
                <img
                  src={plushieUrl}
                  alt="Plushie"
                  className="max-w-full max-h-full object-contain"
                />
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                  Plushie Design
                </div>
              </div>

              {/* Slider handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                onMouseDown={handleMouseDown}
                onTouchStart={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
              >
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg border-2 border-primary flex items-center justify-center">
                  <Move className="w-6 h-6 text-primary" />
                </div>
              </div>

              {/* Instructions */}
              {!isDragging && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-2 rounded-lg text-sm">
                  Drag slider to compare
                </div>
              )}
            </>
          ) : viewMode === 'original' ? (
            <div className="relative flex items-center justify-center">
              <img
                src={originalUrl}
                alt="Original"
                className="max-w-full max-h-full object-contain"
              />
              <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                Original Image
              </div>
            </div>
          ) : (
            <div className="relative flex items-center justify-center">
              <img
                src={plushieUrl}
                alt="Plushie"
                className="max-w-full max-h-full object-contain"
              />
              <div className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
                Plushie Design
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="p-4 border-t bg-muted/30">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyImageUrl(plushieUrl)}
              className="gap-2"
            >
              <Copy className="w-4 h-4" />
              Copy URL
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyImageUrl(originalUrl)}
              className="gap-2"
            >
              <Eye className="w-4 h-4" />
              View Original
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onShare}
              className="gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button
              size="sm"
              onClick={onDownload}
              className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>

        {/* Rating */}
        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rate this generation:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <Button
                  key={rating}
                  variant="ghost"
                  size="sm"
                  className="p-0 h-6 w-6"
                  onClick={() => {
                    // TODO: Handle rating submission
                  }}
                >
                  <Star className="w-4 h-4 hover:fill-yellow-400 hover:text-yellow-400" />
                </Button>
              ))}
            </div>
          </div>
          <Badge variant="outline" className="gap-1">
            <Zap className="w-3 h-3" />
            Premium Quality
          </Badge>
        </div>
      </div>
    </Card>
  );
}