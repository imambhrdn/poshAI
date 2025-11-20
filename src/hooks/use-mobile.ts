"use client";

import { useState, useEffect, useCallback } from 'react';

// Device detection hook
export function useDevice() {
  const [deviceInfo, setDeviceInfo] = useState({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isIOS: false,
    isAndroid: false,
    isSafari: false,
    isChrome: false,
    isFirefox: false,
    isEdge: false,
    pixelRatio: 1,
    screenWidth: 0,
    screenHeight: 0,
    viewportWidth: 0,
    viewportHeight: 0,
    orientation: 'portrait' as 'portrait' | 'landscape',
    touchSupport: false,
  });

  useEffect(() => {
    const updateDeviceInfo = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const screenWidth = window.screen.width;
      const screenHeight = window.screen.height;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      setDeviceInfo({
        isMobile: viewportWidth < 768,
        isTablet: viewportWidth >= 768 && viewportWidth < 1024,
        isDesktop: viewportWidth >= 1024,
        isIOS: /iphone|ipad|ipod/.test(userAgent),
        isAndroid: /android/.test(userAgent),
        isSafari: /safari/.test(userAgent) && !/chrome/.test(userAgent),
        isChrome: /chrome/.test(userAgent),
        isFirefox: /firefox/.test(userAgent),
        isEdge: /edge/.test(userAgent),
        pixelRatio: window.devicePixelRatio || 1,
        screenWidth,
        screenHeight,
        viewportWidth,
        viewportHeight,
        orientation: viewportWidth > viewportHeight ? 'landscape' : 'portrait',
        touchSupport: 'ontouchstart' in window || navigator.maxTouchPoints > 0,
      });
    };

    updateDeviceInfo();
    window.addEventListener('resize', updateDeviceInfo);
    window.addEventListener('orientationchange', updateDeviceInfo);

    return () => {
      window.removeEventListener('resize', updateDeviceInfo);
      window.removeEventListener('orientationchange', updateDeviceInfo);
    };
  }, []);

  return deviceInfo;
}

// Touch gesture hook
export function useTouchGestures(
  elementRef: React.RefObject<HTMLDivElement>,
  options: {
    onSwipeLeft?: () => void;
    onSwipeRight?: () => void;
    onSwipeUp?: () => void;
    onSwipeDown?: () => void;
    onPinch?: (scale: number) => void;
    onTap?: () => void;
    onDoubleTap?: () => void;
    swipeThreshold?: number;
    pinchThreshold?: number;
  } = {}
) {
  const {
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
    onPinch,
    onTap,
    onDoubleTap,
    swipeThreshold = 50,
    pinchThreshold = 10,
  } = options;

  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [isGesturing, setIsGesturing] = useState(false);
  const [lastTap, setLastTap] = useState(0);
  const [initialDistance, setInitialDistance] = useState(0);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      setStartPoint({ x: touch.clientX, y: touch.clientY });
      setIsGesturing(true);
    } else if (e.touches.length === 2 && onPinch) {
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setInitialDistance(distance);
    }
  }, [onPinch]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isGesturing) return;

    if (e.touches.length === 2 && onPinch && initialDistance > 0) {
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = distance / initialDistance;

      if (Math.abs(1 - scale) > pinchThreshold / 100) {
        onPinch(scale);
      }
    }
  }, [isGesturing, onPinch, initialDistance, pinchThreshold]);

  const handleTouchEnd = useCallback((e: TouchEvent) => {
    if (!isGesturing || e.touches.length > 0) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - startPoint.x;
    const deltaY = touch.clientY - startPoint.y;
    const deltaTime = Date.now() - lastTap;

    // Check for tap
    if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
      if (deltaTime < 300) {
        if (onDoubleTap) {
          onDoubleTap();
        } else if (onTap) {
          onTap();
        }
      } else {
        if (onTap) {
          onTap();
        }
      }
      setLastTap(Date.now());
    }

    // Check for swipe
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    if (absDeltaX > swipeThreshold || absDeltaY > swipeThreshold) {
      if (absDeltaX > absDeltaY) {
        // Horizontal swipe
        if (deltaX > 0 && onSwipeRight) {
          onSwipeRight();
        } else if (deltaX < 0 && onSwipeLeft) {
          onSwipeLeft();
        }
      } else {
        // Vertical swipe
        if (deltaY > 0 && onSwipeDown) {
          onSwipeDown();
        } else if (deltaY < 0 && onSwipeUp) {
          onSwipeUp();
        }
      }
    }

    setIsGesturing(false);
    setInitialDistance(0);
  }, [isGesturing, startPoint, lastTap, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown, onPinch, onTap, onDoubleTap, swipeThreshold]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    element.addEventListener('touchstart', handleTouchStart, { passive: true });
    element.addEventListener('touchmove', handleTouchMove, { passive: true });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, [elementRef, handleTouchStart, handleTouchMove, handleTouchEnd]);
}

// Viewport hooks
export function useViewport() {
  const [viewport, setViewport] = useState({
    width: 0,
    height: 0,
    scrollX: 0,
    scrollY: 0,
  });

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      });
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    window.addEventListener('scroll', updateViewport);

    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('scroll', updateViewport);
    };
  }, []);

  return viewport;
}

// Responsive breakpoints hook
export function useBreakpoints() {
  const [breakpoints, setBreakpoints] = useState({
    xs: false, // 0px and up
    sm: false, // 640px and up
    md: false, // 768px and up
    lg: false, // 1024px and up
    xl: false, // 1280px and up
    '2xl': false, // 1536px and up
  });

  useEffect(() => {
    const updateBreakpoints = () => {
      const width = window.innerWidth;
      setBreakpoints({
        xs: width >= 0,
        sm: width >= 640,
        md: width >= 768,
        lg: width >= 1024,
        xl: width >= 1280,
        '2xl': width >= 1536,
      });
    };

    updateBreakpoints();
    window.addEventListener('resize', updateBreakpoints);

    return () => window.removeEventListener('resize', updateBreakpoints);
  }, []);

  return breakpoints;
}

// Safe area insets hook for notched devices
export function useSafeAreaInsets() {
  const [insets, setInsets] = useState({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });

  useEffect(() => {
    const updateInsets = () => {
      const computedStyle = getComputedStyle(document.documentElement);
      setInsets({
        top: parseInt(computedStyle.getPropertyValue('--safe-area-inset-top') || '0', 10),
        right: parseInt(computedStyle.getPropertyValue('--safe-area-inset-right') || '0', 10),
        bottom: parseInt(computedStyle.getPropertyValue('--safe-area-inset-bottom') || '0', 10),
        left: parseInt(computedStyle.getPropertyValue('--safe-area-inset-left') || '0', 10),
      });
    };

    updateInsets();
    window.addEventListener('resize', updateInsets);

    return () => window.removeEventListener('resize', updateInsets);
  }, []);

  return insets;
}

// Network status hook
export function useNetworkStatus() {
  const [networkStatus, setNetworkStatus] = useState({
    online: navigator.onLine,
    connectionType: 'unknown',
    effectiveType: 'unknown',
    downlink: 0,
    rtt: 0,
  });

  useEffect(() => {
    const updateNetworkStatus = () => {
      const connection = (navigator as any).connection ||
                        (navigator as any).mozConnection ||
                        (navigator as any).webkitConnection;

      setNetworkStatus({
        online: navigator.onLine,
        connectionType: connection?.type || 'unknown',
        effectiveType: connection?.effectiveType || 'unknown',
        downlink: connection?.downlink || 0,
        rtt: connection?.rtt || 0,
      });
    };

    updateNetworkStatus();

    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);

    if ((navigator as any).connection) {
      (navigator as any).connection.addEventListener('change', updateNetworkStatus);
    }

    return () => {
      window.removeEventListener('online', updateNetworkStatus);
      window.removeEventListener('offline', updateNetworkStatus);

      if ((navigator as any).connection) {
        (navigator as any).connection.removeEventListener('change', updateNetworkStatus);
      }
    };
  }, []);

  return networkStatus;
}

// Battery status hook
export function useBatteryStatus() {
  const [batteryStatus, setBatteryStatus] = useState({
    charging: false,
    level: 1,
    chargingTime: 0,
    dischargingTime: 0,
    supported: false,
  });

  useEffect(() => {
    const updateBatteryStatus = (battery: any) => {
      setBatteryStatus({
        charging: battery.charging,
        level: battery.level,
        chargingTime: battery.chargingTime,
        dischargingTime: battery.dischargingTime,
        supported: true,
      });
    };

    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        updateBatteryStatus(battery);

        battery.addEventListener('levelchange', () => updateBatteryStatus(battery));
        battery.addEventListener('chargingchange', () => updateBatteryStatus(battery));
        battery.addEventListener('chargingtimechange', () => updateBatteryStatus(battery));
        battery.addEventListener('dischargingtimechange', () => updateBatteryStatus(battery));
      }).catch(() => {
        // Battery API not supported or permission denied
        setBatteryStatus(prev => ({ ...prev, supported: false }));
      });
    } else {
      setBatteryStatus(prev => ({ ...prev, supported: false }));
    }
  }, []);

  return batteryStatus;
}

// Mobile-optimized scrolling hook
export function useMobileScroll(options: {
  smooth?: boolean;
  momentum?: boolean;
  bounce?: boolean;
} = {}) {
  const { smooth = true, momentum = true, bounce = true } = options;

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if ('scrollBehavior' in html.style && smooth) {
      html.style.scrollBehavior = 'smooth';
    }

    // iOS momentum scrolling
    if (momentum && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
      (body.style as any).webkitOverflowScrolling = 'touch';
    }

    // Android bounce scrolling
    if (!bounce) {
      body.style.overscrollBehavior = 'none';
    }

    return () => {
      // Cleanup styles if needed
      if (smooth) {
        html.style.removeProperty('scroll-behavior');
      }
      if (momentum) {
        body.style.removeProperty('-webkit-overflow-scrolling');
      }
      if (!bounce) {
        body.style.removeProperty('overscroll-behavior');
      }
    };
  }, [smooth, momentum, bounce]);
}