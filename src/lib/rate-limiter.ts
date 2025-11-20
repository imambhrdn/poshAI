import { NextRequest } from 'next/server';

// Rate limiting configuration
interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Maximum requests per window
  keyGenerator?: (request: NextRequest) => string; // Custom key generator
  skipSuccessfulRequests?: boolean; // Skip counting successful requests
  skipFailedRequests?: boolean; // Skip counting failed requests
}

// Rate limit store (in-memory for development)
const rateLimitStore = new Map<string, { count: number; resetTime: number; lastAccess: number }>();

// Cleanup interval to prevent memory leaks
const CLEANUP_INTERVAL = 5 * 60 * 1000; // 5 minutes
let cleanupInterval: NodeJS.Timeout | null = null;

// Clean up expired entries
function cleanupStore() {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (now > value.resetTime || now - value.lastAccess > CLEANUP_INTERVAL) {
      rateLimitStore.delete(key);
    }
  }
}

// Start cleanup interval if not already running
function startCleanup() {
  if (!cleanupInterval) {
    cleanupInterval = setInterval(cleanupStore, CLEANUP_INTERVAL);
  }
}

// Default key generator uses IP and User-Agent
function defaultKeyGenerator(request: NextRequest): string {
  const ip = request.headers.get('x-forwarded-for') ||
            request.headers.get('x-real-ip') ||
            'unknown';
  const userAgent = request.headers.get('user-agent') || 'unknown';
  return `${ip}:${userAgent}`;
}

// Rate limiting function
export function createRateLimit(config: RateLimitConfig) {
  const {
    windowMs,
    maxRequests,
    keyGenerator = defaultKeyGenerator,
    skipSuccessfulRequests = false,
    skipFailedRequests = false,
  } = config;

  // Start cleanup interval
  startCleanup();

  return async function rateLimit(request: NextRequest): Promise<{
    success: boolean;
    limit: number;
    remaining: number;
    resetTime: number;
    retryAfter?: number;
  }> {
    const key = keyGenerator(request);
    const now = Date.now();
    const resetTime = now + windowMs;

    // Get existing rate limit data
    let data = rateLimitStore.get(key);

    if (!data || now > data.resetTime) {
      // New window or expired entry
      data = {
        count: 0,
        resetTime,
        lastAccess: now,
      };
      rateLimitStore.set(key, data);
    }

    // Update last access time
    data.lastAccess = now;

    // Calculate remaining requests
    const remaining = Math.max(0, maxRequests - data.count);
    const retryAfter = data.count >= maxRequests ? Math.ceil((data.resetTime - now) / 1000) : undefined;

    return {
      success: data.count < maxRequests,
      limit: maxRequests,
      remaining,
      resetTime: data.resetTime,
      retryAfter,
    };
  };
}

// Middleware to track request completion for skipSuccessful/FailedRequests
export function trackRateLimitRequest(
  key: string,
  success: boolean,
  config: RateLimitConfig
) {
  if (!config.skipSuccessfulRequests && !config.skipFailedRequests) {
    return; // No tracking needed
  }

  const shouldSkip = (success && config.skipSuccessfulRequests) ||
                     (!success && config.skipFailedRequests);

  if (shouldSkip) {
    // Decrement the count since we're skipping this request
    const data = rateLimitStore.get(key);
    if (data && data.count > 0) {
      data.count--;
    }
  }
}

// Predefined rate limit configurations
export const rateLimitConfigs = {
  // Strict rate limiting for authentication endpoints
  auth: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5, // 5 attempts per 15 minutes
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
  },

  // Moderate rate limiting for general API
  api: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 100, // 100 requests per minute
    skipSuccessfulRequests: false,
    skipFailedRequests: true, // Don't count failed requests
  },

  // Lenient rate limiting for file uploads
  upload: {
    windowMs: 60 * 1000, // 1 minute
    maxRequests: 10, // 10 uploads per minute
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
  },

  // Very strict rate limiting for sensitive operations
  sensitive: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 10, // 10 operations per hour
    skipSuccessfulRequests: false,
    skipFailedRequests: false,
  },
} as const;

// Helper function to create rate limit response headers
export function createRateLimitHeaders(result: {
  limit: number;
  remaining: number;
  resetTime: number;
  retryAfter?: number;
}) {
  const headers: Record<string, string> = {
    'X-RateLimit-Limit': result.limit.toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': new Date(result.resetTime).toISOString(),
  };

  if (result.retryAfter) {
    headers['Retry-After'] = result.retryAfter.toString();
  }

  return headers;
}

// Check if rate limiting should be disabled (for development)
export function shouldSkipRateLimit(request: NextRequest): boolean {
  const userAgent = request.headers.get('user-agent') || '';

  // Skip rate limiting for common development tools
  const developmentPatterns = [
    /curl/i,
    /wget/i,
    /postman/i,
    /insomnia/i,
    /httpie/i,
  ];

  return developmentPatterns.some(pattern => pattern.test(userAgent));
}