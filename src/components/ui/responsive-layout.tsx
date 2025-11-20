"use client";

import React, { useState, useEffect } from 'react';
import { useDevice, useViewport, useBreakpoints, useSafeAreaInsets } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  safeArea?: boolean;
}

export function ResponsiveLayout({
  children,
  className = '',
  maxWidth = '2xl',
  padding = 'md',
  safeArea = true,
}: ResponsiveLayoutProps) {
  const { isMobile, isTablet, isDesktop } = useDevice();
  const { width, height } = useViewport();
  const { md, lg, xl } = useBreakpoints();
  const insets = useSafeAreaInsets();

  const maxWidthClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  };

  const paddingClasses = {
    none: '',
    sm: 'p-2 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
    xl: 'p-8 sm:p-12',
  };

  const safeAreaStyles = safeArea
    ? {
        paddingTop: Math.max(insets.top, 16),
        paddingBottom: Math.max(insets.bottom, 16),
        paddingLeft: Math.max(insets.left, 16),
        paddingRight: Math.max(insets.right, 16),
      }
    : {};

  return (
    <div
      className={cn(
        'w-full mx-auto',
        maxWidthClasses[maxWidth],
        paddingClasses[padding],
        className
      )}
      style={safeAreaStyles}
    >
      {children}
    </div>
  );
}

interface GridProps {
  children: React.ReactNode;
  cols?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    '2xl'?: number;
  };
  gap?: number | string;
  className?: string;
}

export function ResponsiveGrid({
  children,
  cols = { xs: 1, sm: 2, md: 3, lg: 4, xl: 5 },
  gap = 4,
  className = '',
}: GridProps) {
  const { xs, sm, md, lg, xl, '2xl': xl2 } = useBreakpoints();

  const currentCols = xl2 ? cols['2xl'] || cols.xl :
                      xl ? cols.xl || cols.lg :
                      lg ? cols.lg || cols.md :
                      md ? cols.md || cols.sm :
                      sm ? cols.sm || cols.xs :
                      cols.xs || 1;

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${currentCols}, minmax(0, 1fr))`,
    gap: typeof gap === 'number' ? `${gap * 0.25}rem` : gap,
  };

  return (
    <div className={cn('', className)} style={gridStyle}>
      {children}
    </div>
  );
}

interface FlexProps {
  children: React.ReactNode;
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse';
  wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
  justify?: 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly';
  align?: 'start' | 'end' | 'center' | 'stretch' | 'baseline';
  gap?: number | string;
  className?: string;
}

export function ResponsiveFlex({
  children,
  direction = 'row',
  wrap = 'nowrap',
  justify = 'start',
  align = 'center',
  gap = 4,
  className = '',
}: FlexProps) {
  const flexStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: direction === 'col' ? 'column' : direction as React.CSSProperties['flexDirection'],
    flexWrap: wrap,
    justifyContent: justify === 'start' ? 'flex-start' :
                     justify === 'end' ? 'flex-end' :
                     justify === 'between' ? 'space-between' :
                     justify === 'around' ? 'space-around' :
                     justify === 'evenly' ? 'space-evenly' : 'center',
    alignItems: align === 'start' ? 'flex-start' :
                 align === 'end' ? 'flex-end' :
                 align === 'stretch' ? 'stretch' :
                 align === 'baseline' ? 'baseline' : 'center',
    gap: typeof gap === 'number' ? `${gap * 0.25}rem` : gap,
  };

  return (
    <div className={cn('', className)} style={flexStyle}>
      {children}
    </div>
  );
}

interface ContainerProps {
  children: React.ReactNode;
  fluid?: boolean;
  className?: string;
}

export function Container({ children, fluid = false, className = '' }: ContainerProps) {
  return (
    <div className={cn(
      fluid ? 'w-full' : 'container mx-auto px-4 sm:px-6 lg:px-8',
      className
    )}>
      {children}
    </div>
  );
}

interface SidebarLayoutProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  sidebarWidth?: number | string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  className?: string;
}

export function SidebarLayout({
  sidebar,
  children,
  sidebarWidth = 280,
  collapsible = false,
  defaultCollapsed = false,
  className = '',
}: SidebarLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const { isMobile, isTablet } = useDevice();

  // Auto-collapse on mobile
  useEffect(() => {
    if (isMobile && collapsible) {
      setIsCollapsed(true);
    }
  }, [isMobile, collapsible]);

  const sidebarStyle = {
    width: isCollapsed ? 0 : sidebarWidth,
    transition: 'width 0.3s ease-in-out',
  };

  const contentStyle = {
    marginLeft: isCollapsed || !collapsible ? 0 : sidebarWidth,
    transition: 'margin-left 0.3s ease-in-out',
  };

  return (
    <div className={cn('flex h-full relative', className)}>
      {/* Mobile overlay */}
      {isMobile && !isCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-full fixed md:relative z-50',
          isCollapsed && 'md:w-0 -translate-x-full md:translate-x-0'
        )}
        style={sidebarStyle}
      >
        {!isCollapsed && sidebar}
      </div>

      {/* Main content */}
      <div
        className="flex-1 overflow-hidden"
        style={contentStyle}
      >
        {children}
      </div>

      {/* Toggle button */}
      {collapsible && (
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="fixed top-4 left-4 z-50 p-2 bg-primary text-primary-foreground rounded-md md:hidden"
        >
          {isCollapsed ? '→' : '←'}
        </button>
      )}
    </div>
  );
}

interface CardGridProps {
  children: React.ReactNode;
  minCardWidth?: number;
  gap?: number;
  className?: string;
}

export function CardGrid({
  children,
  minCardWidth = 300,
  gap = 16,
  className = '',
}: CardGridProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [columns, setColumns] = useState(1);

  useEffect(() => {
    const updateColumns = () => {
      if (!containerRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      const calculatedColumns = Math.max(1, Math.floor((containerWidth + gap) / (minCardWidth + gap)));
      setColumns(calculatedColumns);
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);

    return () => window.removeEventListener('resize', updateColumns);
  }, [minCardWidth, gap]);

  return (
    <div
      ref={containerRef}
      className={cn('w-full', className)}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: `${gap}px`,
      }}
    >
      {children}
    </div>
  );
}

interface AdaptiveSpacingProps {
  children: React.ReactNode;
  scale?: number;
  className?: string;
}

export function AdaptiveSpacing({
  children,
  scale = 1,
  className = '',
}: AdaptiveSpacingProps) {
  const { width } = useViewport();
  const { isMobile } = useDevice();

  const adaptiveScale = isMobile ? scale * 0.8 : scale;
  const baseSpacing = 16; // 1rem in pixels
  const spacing = baseSpacing * adaptiveScale;

  return (
    <div
      className={cn('', className)}
      style={{
        padding: `${spacing}px`,
        gap: `${spacing}px`,
      }}
    >
      {children}
    </div>
  );
}

// Utility component for responsive text
interface ResponsiveTextProps {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  className?: string;
}

export function ResponsiveText({
  children,
  size = 'md',
  weight = 'normal',
  className = '',
}: ResponsiveTextProps) {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
    '4xl': 'text-4xl',
    '5xl': 'text-5xl',
  };

  const weightClasses = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  return (
    <p className={cn(sizeClasses[size], weightClasses[weight], className)}>
      {children}
    </p>
  );
}