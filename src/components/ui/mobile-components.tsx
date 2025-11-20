"use client";

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useTouchGestures, useDevice } from '@/hooks/use-mobile';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  height?: 'auto' | 'half' | 'full' | number;
  snapPoints?: number[];
  className?: string;
}

export function BottomSheet({
  isOpen,
  onClose,
  children,
  height = 'auto',
  snapPoints = [0, 0.5, 1],
  className = '',
}: BottomSheetProps) {
  const [currentSnap, setCurrentSnap] = useState(0);
  const sheetRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useDevice();

  const sheetHeight = typeof height === 'number' ? height :
                       height === 'full' ? '100vh' :
                       height === 'half' ? '50vh' : 'auto';

  useTouchGestures(sheetRef, {
    onSwipeDown: () => {
      if (currentSnap > 0) {
        setCurrentSnap(prev => Math.max(0, prev - 1));
      } else {
        onClose();
      }
    },
    onSwipeUp: () => {
      setCurrentSnap(prev => Math.min(snapPoints.length - 1, prev + 1));
    },
  });

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isMobile) {
    return (
      <div
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center',
          'bg-black/50 backdrop-blur-sm',
          className
        )}
        onClick={onClose}
      >
        <div
          className="bg-background rounded-lg shadow-xl max-w-lg w-full m-4 max-h-[90vh] overflow-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-50',
        !isOpen && 'pointer-events-none',
        className
      )}
    >
      {/* Backdrop */}
      <div
        className={cn(
          'absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        className={cn(
          'absolute bottom-0 left-0 right-0 bg-background rounded-t-xl shadow-2xl',
          'transition-transform duration-300 ease-out',
          isOpen ? 'translate-y-0' : 'translate-y-full',
          className
        )}
        style={{
          height: sheetHeight,
          maxHeight: snapPoints[currentSnap] ? `${snapPoints[currentSnap] * 100}vh` : undefined,
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center py-3">
          <div className="w-12 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pb-6">
          {children}
        </div>
      </div>
    </div>
  );
}

interface SwipeableCardProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
  className?: string;
}

export function SwipeableCard({
  children,
  onSwipeLeft,
  onSwipeRight,
  threshold = 100,
  className = '',
}: SwipeableCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  useTouchGestures(cardRef, {
    onSwipeLeft: onSwipeLeft,
    onSwipeRight: onSwipeRight,
    swipeThreshold: threshold,
  });

  return (
    <div
      ref={cardRef}
      className={cn(
        'relative touch-none transition-transform duration-200 ease-out',
        className
      )}
      style={{
        transform: `translateX(${offsetX}px)`,
      }}
    >
      {children}
    </div>
  );
}

interface MobileModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
}

export function MobileModal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  className = '',
}: MobileModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    full: 'max-w-full mx-4',
  };

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4',
        !isOpen && 'pointer-events-none opacity-0',
        'transition-opacity duration-300',
        className
      )}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div
        ref={modalRef}
        className={cn(
          'relative bg-background rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden',
          'w-full',
          sizeClasses[size],
          'transition-all duration-300 transform',
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        )}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-xl font-semibold">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
  isRefreshing?: boolean;
  threshold?: number;
  className?: string;
}

export function PullToRefresh({
  onRefresh,
  children,
  isRefreshing = false,
  threshold = 80,
  className = '',
}: PullToRefreshProps) {
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);

  const handleTouchStart = (e: TouchEvent) => {
    if (containerRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
      setIsPulling(true);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isPulling || !containerRef.current) return;

    const currentY = e.touches[0].clientY;
    const diff = currentY - startY.current;

    if (diff > 0 && containerRef.current.scrollTop === 0) {
      e.preventDefault();
      const resistance = diff > threshold ? threshold + (diff - threshold) * 0.3 : diff;
      setPullDistance(Math.min(resistance, threshold * 1.5));
    }
  };

  const handleTouchEnd = () => {
    if (pullDistance >= threshold && !isRefreshing) {
      onRefresh();
    }
    setPullDistance(0);
    setIsPulling(false);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('touchstart', handleTouchStart);
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [pullDistance, threshold, isRefreshing]);

  const refreshOpacity = Math.min(pullDistance / threshold, 1);
  const rotateAngle = (pullDistance / threshold) * 360;

  return (
    <div
      ref={containerRef}
      className={cn('h-full overflow-y-auto', className)}
    >
      {/* Pull indicator */}
      <div
        className="absolute top-0 left-0 right-0 flex justify-center items-center pointer-events-none z-10"
        style={{
          height: Math.max(0, pullDistance),
          opacity: refreshOpacity,
        }}
      >
        <div
          className="bg-primary/20 rounded-full p-3 mb-2"
          style={{
            transform: `rotate(${isRefreshing ? rotateAngle + 360 : rotateAngle}deg)`,
            transition: isRefreshing ? 'transform 0.5s linear infinite' : 'none',
          }}
        >
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          transform: `translateY(${pullDistance}px)`,
          transition: isPulling ? 'none' : 'transform 0.3s ease-out',
        }}
      >
        {children}
      </div>

      {/* Loading overlay */}
      {isRefreshing && (
        <div className="absolute top-0 left-0 right-0 flex justify-center items-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      )}
    </div>
  );
}

interface FloatingActionProps {
  children: React.ReactNode;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  className?: string;
}

export function FloatingAction({
  children,
  position = 'bottom-right',
  className = '',
}: FloatingActionProps) {
  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6',
  };

  return (
    <div
      className={cn(
        'fixed z-50',
        positionClasses[position],
        className
      )}
    >
      {children}
    </div>
  );
}

interface HamburgerMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function HamburgerMenu({ isOpen, onToggle, className = '' }: HamburgerMenuProps) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'relative w-6 h-5 flex flex-col justify-center items-center bg-transparent border-none cursor-pointer',
        'focus:outline-none focus:ring-2 focus:ring-primary',
        className
      )}
      aria-expanded={isOpen}
      aria-label="Toggle navigation menu"
    >
      <span
        className={cn(
          'absolute w-full h-0.5 bg-current transition-all duration-300 ease-in-out',
          isOpen ? 'top-2 rotate-45' : 'top-0'
        )}
      />
      <span
        className={cn(
          'absolute w-full h-0.5 bg-current transition-all duration-300 ease-in-out',
          isOpen ? 'opacity-0' : 'top-2'
        )}
      />
      <span
        className={cn(
          'absolute w-full h-0.5 bg-current transition-all duration-300 ease-in-out',
          isOpen ? 'top-2 -rotate-45' : 'top-4'
        )}
      />
    </button>
  );
}