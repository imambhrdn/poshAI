"use client";

import { useEffect, useRef, useState, useCallback } from 'react';

// Keyboard navigation hook
export function useKeyboardNavigation(
  items: HTMLElement[],
  options: {
    orientation?: 'horizontal' | 'vertical';
    loop?: boolean;
    activateOnEnter?: boolean;
    activateOnSpace?: boolean;
  } = {}
) {
  const {
    orientation = 'vertical',
    loop = true,
    activateOnEnter = true,
    activateOnSpace = true,
  } = options;

  const [focusedIndex, setFocusedIndex] = useState(-1);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const { key } = event;

    const isVertical = orientation === 'vertical';
    const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';
    const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';

    switch (key) {
      case nextKey:
        event.preventDefault();
        setFocusedIndex((prev) => {
          const next = prev + 1;
          if (next >= items.length) {
            return loop ? 0 : prev;
          }
          return next;
        });
        break;

      case prevKey:
        event.preventDefault();
        setFocusedIndex((prev) => {
          const next = prev - 1;
          if (next < 0) {
            return loop ? items.length - 1 : prev;
          }
          return next;
        });
        break;

      case 'Home':
        event.preventDefault();
        setFocusedIndex(0);
        break;

      case 'End':
        event.preventDefault();
        setFocusedIndex(items.length - 1);
        break;

      case 'Enter':
        if (activateOnEnter && focusedIndex >= 0 && items[focusedIndex]) {
          event.preventDefault();
          items[focusedIndex].click();
        }
        break;

      case ' ':
        if (activateOnSpace && focusedIndex >= 0 && items[focusedIndex]) {
          event.preventDefault();
          items[focusedIndex].click();
        }
        break;

      case 'Escape':
        setFocusedIndex(-1);
        break;
    }
  }, [items, focusedIndex, orientation, loop, activateOnEnter, activateOnSpace]);

  useEffect(() => {
    const element = focusedIndex >= 0 && items[focusedIndex];
    if (element) {
      element.focus();
    }
  }, [focusedIndex, items]);

  return {
    focusedIndex,
    setFocusedIndex,
    handleKeyDown,
  };
}

// Focus trap hook for modals and dropdowns
export function useFocusTrap(isActive: boolean = true) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const container = containerRef.current;
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>;

    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    container.addEventListener('keydown', handleTabKey);

    // Focus first element when trap is activated
    firstElement?.focus();

    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  }, [isActive]);

  return containerRef;
}

// Screen reader announcement hook
export function useScreenReader() {
  const announceToScreenReader = useCallback((message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;

    document.body.appendChild(announcement);

    // Remove after announcement
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }, []);

  return { announceToScreenReader };
}

// Reduced motion detection
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

// High contrast detection
export function useHighContrast() {
  const [prefersHighContrast, setPrefersHighContrast] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-contrast: high)');
    setPrefersHighContrast(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersHighContrast(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersHighContrast;
}

// Color scheme detection
export function useColorScheme() {
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setColorScheme(mediaQuery.matches ? 'dark' : 'light');

    const handleChange = (event: MediaQueryListEvent) => {
      setColorScheme(event.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return colorScheme;
}

// Skip links hook
export function useSkipLinks() {
  const [showSkipLinks, setShowSkipLinks] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        setShowSkipLinks(true);
      }
    };

    const handleMouseDown = () => {
      setShowSkipLinks(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  return { showSkipLinks };
}

// ARIA attributes generator
export function useAriaAttributes(options: {
  label?: string;
  labelledby?: string;
  describedby?: string;
  required?: boolean;
  invalid?: boolean;
  expanded?: boolean;
  selected?: boolean;
  busy?: boolean;
  disabled?: boolean;
}) {
  const ariaAttributes: Record<string, string | boolean> = {};

  if (options.label) ariaAttributes['aria-label'] = options.label;
  if (options.labelledby) ariaAttributes['aria-labelledby'] = options.labelledby;
  if (options.describedby) ariaAttributes['aria-describedby'] = options.describedby;
  if (options.required) ariaAttributes['aria-required'] = options.required;
  if (options.invalid) ariaAttributes['aria-invalid'] = true;
  if (options.expanded !== undefined) ariaAttributes['aria-expanded'] = options.expanded;
  if (options.selected) ariaAttributes['aria-selected'] = options.selected;
  if (options.busy) ariaAttributes['aria-busy'] = options.busy;
  if (options.disabled) ariaAttributes['aria-disabled'] = options.disabled;

  return ariaAttributes;
}

// Live regions management
export function useLiveRegion() {
  const [liveRegion, setLiveRegion] = useState<HTMLElement | null>(null);

  const createLiveRegion = useCallback((polite: boolean = true) => {
    const region = document.createElement('div');
    region.setAttribute('aria-live', polite ? 'polite' : 'assertive');
    region.setAttribute('aria-atomic', 'true');
    region.className = 'sr-only';
    document.body.appendChild(region);
    setLiveRegion(region);

    return region;
  }, []);

  const announce = useCallback((message: string, polite: boolean = true) => {
    let region = liveRegion;

    if (!region) {
      region = createLiveRegion(polite);
    }

    if (region) {
      region.textContent = message;
    }
  }, [liveRegion, createLiveRegion]);

  const cleanup = useCallback(() => {
    if (liveRegion && liveRegion.parentNode) {
      liveRegion.parentNode.removeChild(liveRegion);
      setLiveRegion(null);
    }
  }, [liveRegion]);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  return { announce, createLiveRegion, cleanup };
}

// Accessible progress indicator
export function useAccessibleProgress(value: number, max: number = 100) {
  const [announcement, setAnnouncement] = useState('');

  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  useEffect(() => {
    setAnnouncement(`${Math.round(percentage)}% complete`);
  }, [percentage]);

  return {
    value,
    max,
    percentage,
    announcement,
    ariaAttributes: {
      'aria-valuenow': value,
      'aria-valuemin': 0,
      'aria-valuemax': max,
      'aria-valuetext': announcement,
    },
  };
}