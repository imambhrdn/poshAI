import { NextRequest, NextResponse } from 'next/server';
import { createRateLimit, createRateLimitHeaders, shouldSkipRateLimit, rateLimitConfigs } from './rate-limiter';

// Middleware function that can be used in API routes
export async function rateLimitMiddleware(
  request: NextRequest,
  config: keyof typeof rateLimitConfigs | RateLimitConfig
): Promise<{
  success: boolean;
  response?: NextResponse;
}> {
  // Skip rate limiting in development or for development tools
  if (process.env.NODE_ENV === 'development' && shouldSkipRateLimit(request)) {
    return { success: true };
  }

  // Get configuration
  const rateLimitConfig = typeof config === 'string'
    ? rateLimitConfigs[config]
    : config;

  // Create rate limiter
  const rateLimit = createRateLimit(rateLimitConfig);

  // Check rate limit
  const result = await rateLimit(request);

  // Create headers
  const headers = createRateLimitHeaders(result);

  // If rate limited, return 429 response
  if (!result.success) {
    const response = NextResponse.json(
      {
        success: false,
        error: 'Too many requests. Please try again later.',
        retryAfter: result.retryAfter,
        timestamp: new Date().toISOString(),
      },
      {
        status: 429,
        headers,
      }
    );

    return { success: false, response };
  }

  // Add rate limit headers to a existing response or create a new one
  const addHeadersToResponse = (response?: NextResponse) => {
    if (!response) {
      response = new NextResponse();
    }

    Object.entries(headers).forEach(([key, value]) => {
      response.headers.set(key, value);
    });

    return response;
  };

  return { success: true };
}

// Helper function to apply rate limiting to existing responses
export function applyRateLimitHeaders(
  response: NextResponse,
  result: {
    limit: number;
    remaining: number;
    resetTime: number;
    retryAfter?: number;
  }
): NextResponse {
  const headers = createRateLimitHeaders(result);

  Object.entries(headers).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

// Decorator for API routes to handle rate limiting
export function withRateLimit<T extends any[], R>(
  handler: (request: NextRequest, ...args: T) => Promise<R>,
  config: keyof typeof rateLimitConfigs | RateLimitConfig
) {
  return async (request: NextRequest, ...args: T): Promise<R> => {
    // Check rate limit
    const rateLimitResult = await rateLimitMiddleware(request, config);

    // If rate limited, return the rate limit response
    if (!rateLimitResult.success && rateLimitResult.response) {
      return rateLimitResult.response as unknown as R;
    }

    // Execute the original handler
    const response = await handler(request, ...args);

    // Apply rate limit headers to successful responses
    if (response instanceof NextResponse) {
      const rateLimit = createRateLimit(
        typeof config === 'string' ? rateLimitConfigs[config] : config
      );
      const rateLimitData = await rateLimit(request);

      return applyRateLimitHeaders(response, rateLimitData) as unknown as R;
    }

    return response;
  };
}

// Rate limiting types
export type RateLimitConfig = {
  windowMs: number;
  maxRequests: number;
  keyGenerator?: (request: NextRequest) => string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
};