"use client";

import { useEffect, useRef, useState, useCallback } from 'react';

// Web Vitals monitoring
export function useWebVitals() {
  const [metrics, setMetrics] = useState({
    lcp: 0, // Largest Contentful Paint
    fid: 0, // First Input Delay
    cls: 0, // Cumulative Layout Shift
    fcp: 0, // First Contentful Paint
    ttfb: 0, // Time to First Byte
  });

  useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'largest-contentful-paint') {
          setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
        }
        if (entry.entryType === 'first-input') {
          const firstInputEntry = entry as any;
          setMetrics(prev => ({ ...prev, fid: firstInputEntry.processingStart - firstInputEntry.startTime }));
        }
        if (entry.entryType === 'layout-shift') {
          if (!(entry as any).hadRecentInput) {
            setMetrics(prev => ({ ...prev, cls: prev.cls + (entry as any).value }));
          }
        }
      });
    });

    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });

    return () => observer.disconnect();
  }, []);

  return metrics;
}

// Performance monitoring for component renders
export function useRenderTime(componentName: string) {
  const renderCount = useRef(0);
  const renderStart = useRef<number>(() => Date.now());

  useEffect(() => {
    renderCount.current += 1;
    const renderTime = Date.now() - renderStart.current;

    // Log render performance in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`${componentName} render #${renderCount.current}: ${renderTime}ms`);
    }

    // Send to analytics in production
    if (process.env.NODE_ENV === 'production') {
      // Analytics implementation would go here
      // analytics.track('component_render_time', {
      //   component: componentName,
      //   renderTime,
      //   renderCount: renderCount.current,
      // });
    }

    renderStart.current = Date.now();
  });
}

// Intersection Observer for tracking visibility
export function useVisibilityAnalytics(
  elementRef: React.RefObject<Element>,
  componentName: string,
  threshold = 0.5
) {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleTime, setVisibleTime] = useState(0);
  const visibilityStart = useRef<number | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const currentlyVisible = entry.isIntersecting && entry.intersectionRatio >= threshold;

        if (currentlyVisible !== isVisible) {
          setIsVisible(currentlyVisible);

          if (currentlyVisible) {
            visibilityStart.current = Date.now();
          } else if (visibilityStart.current) {
            const timeVisible = Date.now() - visibilityStart.current;
            setVisibleTime(prev => prev + timeVisible);

            // Track visibility time
            if (process.env.NODE_ENV === 'development') {
              console.log(`${componentName} was visible for ${timeVisible}ms`);
            }

            visibilityStart.current = null;
          }
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [elementRef, componentName, threshold, isVisible]);

  return { isVisible, visibleTime };
}

// Resource timing monitoring
export function useResourceTiming() {
  const [resources, setResources] = useState<PerformanceResourceTiming[]>([]);

  useEffect(() => {
    const updateResources = () => {
      const resourceEntries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      setResources(resourceEntries);
    };

    // Initial load
    updateResources();

    // Monitor new resources
    const observer = new PerformanceObserver((list) => {
      updateResources();
    });

    observer.observe({ entryTypes: ['resource'] });

    return () => observer.disconnect();
  }, []);

  const getResourceMetrics = useCallback(() => {
    return {
      totalResources: resources.length,
      totalSize: resources.reduce((sum, resource) => {
        return sum + (resource.transferSize || 0);
      }, 0),
      slowResources: resources.filter(resource =>
        resource.duration > 1000 // Resources taking more than 1 second
      ),
      failedResources: resources.filter(resource =>
        resource.responseStatus >= 400
      ),
    };
  }, [resources]);

  return { resources, getResourceMetrics };
}

// Memory usage monitoring (Chrome-only)
export function useMemoryUsage() {
  const [memory, setMemory] = useState<{
    used: number;
    total: number;
    limit: number;
  } | null>(null);

  useEffect(() => {
    const updateMemory = () => {
      if ('memory' in performance) {
        const perfMemory = (performance as any).memory;
        setMemory({
          used: perfMemory.usedJSHeapSize,
          total: perfMemory.totalJSHeapSize,
          limit: perfMemory.jsHeapSizeLimit,
        });
      }
    };

    updateMemory();
    const interval = setInterval(updateMemory, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return memory;
}

// Custom hook for measuring load time of async operations
export function useLoadTime() {
  const startTiming = useCallback((operation: string) => {
    const startTime = performance.now();
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;

      if (process.env.NODE_ENV === 'development') {
        console.log(`${operation} completed in ${duration.toFixed(2)}ms`);
      }

      return duration;
    };
  }, []);

  return { startTiming };
}

// FPS monitoring for smooth animations
export function useFPS() {
  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastTime = useRef(() => performance.now());

  useEffect(() => {
    let animationId: number;

    const updateFPS = (currentTime: number) => {
      frameCount.current++;

      if (currentTime - lastTime.current >= 1000) {
        setFps(frameCount.current);
        frameCount.current = 0;
        lastTime.current = currentTime;
      }

      animationId = requestAnimationFrame(updateFPS);
    };

    animationId = requestAnimationFrame(updateFPS);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return fps;
}