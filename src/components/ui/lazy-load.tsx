"use client";

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface LazyLoadProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
  rootMargin?: string;
  threshold?: number;
  triggerOnce?: boolean;
}

export function LazyLoad({
  children,
  fallback,
  className,
  rootMargin = '50px',
  threshold = 0.1,
  triggerOnce = true,
}: LazyLoadProps) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasBeenTriggered, setHasBeenTriggered] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (triggerOnce) {
            setHasBeenTriggered(true);
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false);
        }
      },
      {
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, threshold, triggerOnce]);

  // Default fallback
  const defaultFallback = (
    <div className="animate-pulse bg-muted rounded-lg" style={{ aspectRatio: '1/1' }} />
  );

  const shouldShow = triggerOnce ? hasBeenTriggered : isIntersecting;

  return (
    <div ref={elementRef} className={cn('w-full', className)}>
      {shouldShow ? children : (fallback || defaultFallback)}
    </div>
  );
}

// Hook for lazy loading any component
export function useLazyLoad<T extends React.ComponentType<any>>(
  componentFactory: () => Promise<{ default: T }>,
  deps: React.DependencyList = []
) {
  const [Component, setComponent] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    componentFactory()
      .then(({ default: LoadedComponent }) => {
        setComponent(() => LoadedComponent);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error('Failed to load component'));
      })
      .finally(() => {
        setLoading(false);
      });
  }, deps);

  return { Component, loading, error };
}

// Virtual list component for large datasets
interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  overscan?: number;
}

export function VirtualList<T>({
  items,
  itemHeight,
  containerHeight,
  renderItem,
  className,
  overscan = 5,
}: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleStart = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleEnd = Math.min(
    items.length,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  );

  const visibleItems = items.slice(visibleStart, visibleEnd);

  const handleScroll = () => {
    if (containerRef.current) {
      setScrollTop(containerRef.current.scrollTop);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn('overflow-auto', className)}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.map((item, index) => (
          <div
            key={visibleStart + index}
            style={{
              position: 'absolute',
              top: (visibleStart + index) * itemHeight,
              left: 0,
              right: 0,
              height: itemHeight,
            }}
          >
            {renderItem(item, visibleStart + index)}
          </div>
        ))}
      </div>
    </div>
  );
}

// Masonry grid layout for gallery
interface MasonryGridProps {
  items: React.ReactNode[];
  columns?: number;
  gap?: number;
  className?: string;
}

export function MasonryGrid({
  items,
  columns = 3,
  gap = 16,
  className,
}: MasonryGridProps) {
  const [columnHeights, setColumnHeights] = useState<number[]>(
    new Array(columns).fill(0)
  );
  const [positionedItems, setPositionedItems] = useState<
    Array<{ item: React.ReactNode; index: number; x: number; y: number }>
  >([]);

  useEffect(() => {
    const layoutItems = () => {
      const heights = new Array(columns).fill(0);
      const positioned = items.map((item, index) => {
        // Find shortest column
        const shortestColumnIndex = heights.indexOf(Math.min(...heights));
        const x = shortestColumnIndex * (100 / columns);
        const y = heights[shortestColumnIndex];

        // Estimate item height (in a real app, you'd measure this)
        const itemHeight = 200 + Math.random() * 100; // Random height for demo
        heights[shortestColumnIndex] += itemHeight + gap;

        return { item, index, x, y };
      });

      setColumnHeights(heights);
      setPositionedItems(positioned);
    };

    layoutItems();
  }, [items, columns, gap]);

  const maxColumnHeight = Math.max(...columnHeights);

  return (
    <div
      className={cn('relative', className)}
      style={{ height: maxColumnHeight }}
    >
      {positionedItems.map(({ item, index, x, y }) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            left: `${x}%`,
            top: y,
            width: `${100 / columns}%`,
            padding: gap / 2,
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}