"use client";

import React, { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/use-accessibility';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: keyof React.React.JSX.IntrinsicElements;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 300,
  className = '',
  as: Component = 'div',
}: FadeInProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const style = prefersReducedMotion
    ? {}
    : {
        opacity: isVisible ? 1 : 0,
        transform: `translateY(${isVisible ? 0 : 20}px)`,
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
        transitionDelay: `${delay}ms`,
      };

  return React.createElement(
    Component,
    {
      ref,
      style: style as React.CSSProperties,
      className,
    },
    children
  );
}

interface SlideInProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  as?: string;
}

export function SlideIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 300,
  className = '',
  as: Component = 'div',
}: SlideInProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (prefersReducedMotion) return {};

    switch (direction) {
      case 'left':
        return { transform: `translateX(${isVisible ? 0 : -50}px)` };
      case 'right':
        return { transform: `translateX(${isVisible ? 0 : 50}px)` };
      case 'up':
        return { transform: `translateY(${isVisible ? 0 : 50}px)` };
      case 'down':
        return { transform: `translateY(${isVisible ? 0 : -50}px)` };
      default:
        return { transform: `translateY(${isVisible ? 0 : 50}px)` };
    }
  };

  const style = {
    opacity: prefersReducedMotion ? 1 : (isVisible ? 1 : 0),
    transition: prefersReducedMotion
      ? 'none'
      : `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
    transitionDelay: prefersReducedMotion ? '0ms' : `${delay}ms`,
    ...getTransform(),
  };

  return React.createElement(
    Component,
    {
      ref,
      style: style as React.CSSProperties,
      className,
    },
    children
  );
}

interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: string;
}

export function ScaleIn({
  children,
  delay = 0,
  duration = 300,
  className = '',
  as: Component = 'div',
}: ScaleInProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const style = prefersReducedMotion
    ? {}
    : {
        opacity: isVisible ? 1 : 0,
        transform: `scale(${isVisible ? 1 : 0.9})`,
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
        transitionDelay: `${delay}ms`,
      };

  return React.createElement(
    Component,
    {
      ref,
      style: style as React.CSSProperties,
      className,
    },
    children
  );
}

interface StaggerProps {
  children: React.ReactNode[];
  staggerDelay?: number;
  animation?: 'fade' | 'slide' | 'scale';
  className?: string;
  as?: string;
}

export function Stagger({
  children,
  staggerDelay = 100,
  animation = 'fade',
  className = '',
  as: Component = 'div',
}: StaggerProps) {
  const AnimationComponent = animation === 'fade' ? FadeIn :
                            animation === 'slide' ? SlideIn : ScaleIn;

  return React.createElement(
    Component,
    { className },
    React.Children.map(children, (child, index) => (
      <AnimationComponent
        key={index}
        delay={index * staggerDelay}
        as="div"
        className="inline-block"
      >
        {child}
      </AnimationComponent>
    ))
  );
}

interface PulseProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'subtle' | 'normal' | 'strong';
}

export function Pulse({ children, className = '', intensity = 'subtle' }: PulseProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const intensityClasses = {
    subtle: 'animate-pulse',
    normal: 'animate-pulse',
    strong: 'animate-pulse',
  };

  return (
    <div className={`${intensityClasses[intensity]} ${className}`}>
      {children}
    </div>
  );
}

interface SpinProps {
  children: React.ReactNode;
  className?: string;
  speed?: 'slow' | 'normal' | 'fast';
}

export function Spin({ children, className = '', speed = 'normal' }: SpinProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const speedClasses = {
    slow: 'animate-spin-slow',
    normal: 'animate-spin',
    fast: 'animate-spin-fast',
  };

  return (
    <div className={`${speedClasses[speed]} ${className}`}>
      {children}
    </div>
  );
}

interface BounceProps {
  children: React.ReactNode;
  className?: string;
  trigger?: 'hover' | 'always';
}

export function Bounce({ children, className = '', trigger = 'hover' }: BounceProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const animationClass = trigger === 'hover'
    ? 'hover:animate-bounce'
    : 'animate-bounce';

  return (
    <div className={`${animationClass} ${className}`}>
      {children}
    </div>
  );
}

// Custom CSS-in-JS animations for more control
export const animations = {
  // Entry animations
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  slideDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },
  slideLeft: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },
  slideRight: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  },

  // Utility animations
  shake: {
    animate: { x: [-10, 10, -10, 10, 0] },
    transition: { duration: 0.5 },
  },
  pulse: {
    animate: { scale: [1, 1.05, 1] },
    transition: { duration: 1, repeat: Infinity },
  },
  bounce: {
    animate: { y: [0, -10, 0] },
    transition: { duration: 0.5, repeat: Infinity },
  },
};

// Hook for intersection observer animations
export function useIntersectionAnimation(
  threshold: number = 0.1,
  rootMargin: string = '0px'
) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}