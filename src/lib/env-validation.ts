import { z } from 'zod';

// Environment variable schema
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform(Number).default(3000),

  // Database
  POSTGRES_URL: z.string().min(1, 'Database URL is required'),

  // Better Auth
  BETTER_AUTH_SECRET: z.string().min(32, 'Better Auth secret must be at least 32 characters'),
  BETTER_AUTH_URL: z.string().url().optional(),

  // Google OAuth
  GOOGLE_CLIENT_ID: z.string().min(1, 'Google Client ID is required'),
  GOOGLE_CLIENT_SECRET: z.string().min(1, 'Google Client Secret is required'),

  // OpenRouter / AI
  OPENROUTER_API_KEY: z.string().min(1, 'OpenRouter API key is required'),
  OPENROUTER_MODEL: z.string().default('openai/gpt-5-mini'),

  // App URLs
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),

  // Optional: AWS S3 for file storage
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_REGION: z.string().optional(),
  AWS_S3_BUCKET: z.string().optional(),

  // Optional: Redis for caching
  REDIS_URL: z.string().url().optional(),

  // Optional: Email service
  RESEND_API_KEY: z.string().optional(),
  FROM_EMAIL: z.string().email().optional(),

  // Optional: Analytics
  NEXT_PUBLIC_ANALYTICS_ID: z.string().optional(),
  SENTRY_DSN: z.string().url().optional(),

  // OpenAI (if used directly)
  OPENAI_API_KEY: z.string().optional(),

  // Clerk (alternative auth)
  CLERK_SECRET_KEY: z.string().optional(),
  CLERK_PUBLISHABLE_KEY: z.string().optional(),
});

// Validate and parse environment variables
function validateEnv() {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.issues
        .filter(err => err.code === z.ZodIssueCode.invalid_string)
        .map(err => err.path.join('.'))
        .join(', ');

      const invalidVars = error.issues
        .filter(err => err.code !== z.ZodIssueCode.invalid_string)
        .map(err => `${err.path.join('.')}: ${err.message}`)
        .join(', ');

      console.error('❌ Environment Validation Error');

      if (missingVars) {
        console.error(`❌ Missing required environment variables: ${missingVars}`);
      }

      if (invalidVars) {
        console.error(`❌ Invalid environment variables: ${invalidVars}`);
      }

      console.error('\n💡 Please check your .env.local file and ensure all required variables are set.');

      // Exit with error in production
      if (process.env.NODE_ENV === 'production') {
        process.exit(1);
      }
    } else {
      console.error('❌ Unknown environment validation error:', error);
    }

    // Return partial env for development
    return {
      NODE_ENV: process.env.NODE_ENV || 'development',
      PORT: 3000,
      NEXT_PUBLIC_APP_URL: 'http://localhost:3000',
      // Add other optional vars with defaults
      ...process.env,
    };
  }
}

// Get validated environment variables
export const env = validateEnv();

// Type-safe environment variable access
export function getEnvVar(key: keyof typeof env): string | undefined {
  return env[key];
}

// Check if a required environment variable is available
export function hasRequiredEnvVar(key: keyof Omit<typeof env, 'NODE_ENV' | 'PORT' | 'NEXT_PUBLIC_APP_URL'>): boolean {
  return !!env[key];
}

// Validate OpenRouter configuration
export function validateOpenRouterConfig() {
  const apiKey = env.OPENROUTER_API_KEY;
  const model = env.OPENROUTER_MODEL;

  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is required for AI functionality');
  }

  if (!apiKey.startsWith('sk-or-v1-')) {
    throw new Error('Invalid OpenRouter API key format. Must start with "sk-or-v1-"');
  }

  return { apiKey, model };
}

// Validate database connection
export function validateDatabaseConfig() {
  const dbUrl = env.POSTGRES_URL;

  if (!dbUrl) {
    throw new Error('POSTGRES_URL is required for database connection');
  }

  // Basic URL validation
  try {
    const url = new URL(dbUrl);
    if (!['postgres:', 'postgresql:'].includes(url.protocol)) {
      throw new Error('Database URL must use postgres:// or postgresql:// protocol');
    }
  } catch (error) {
    throw new Error('Invalid database URL format');
  }

  return dbUrl;
}

// Validate Better Auth configuration
export function validateAuthConfig() {
  const secret = env.BETTER_AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error('BETTER_AUTH_SECRET must be at least 32 characters long');
  }

  // Check if it contains enough entropy
  const hasLowercase = /[a-z]/.test(secret);
  const hasUppercase = /[A-Z]/.test(secret);
  const hasNumbers = /\d/.test(secret);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(secret);

  const entropyScore = [hasLowercase, hasUppercase, hasNumbers, hasSpecial].filter(Boolean).length;

  if (entropyScore < 3) {
    console.warn('⚠️  Better Auth secret should contain uppercase, lowercase, numbers, and special characters for better security');
  }

  return secret;
}

// Validate Google OAuth configuration
export function validateGoogleOAuth() {
  const clientId = env.GOOGLE_CLIENT_ID;
  const clientSecret = env.GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('Both GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are required for Google OAuth');
  }

  // Basic format validation
  if (clientId.length < 10) {
    throw new Error('Google Client ID appears to be invalid');
  }

  if (clientSecret.length < 10) {
    throw new Error('Google Client Secret appears to be invalid');
  }

  return { clientId, clientSecret };
}

// Safe environment variable getter with fallback
export function safeEnvVar(key: string, fallback?: string): string {
  return getEnvVar(key as keyof typeof env) || fallback || '';
}

// Server-side only environment variables (not exposed to client)
export const serverEnv = {
  // Database
  POSTGRES_URL: env.POSTGRES_URL,

  // Authentication
  BETTER_AUTH_SECRET: env.BETTER_AUTH_SECRET,
  BETTER_AUTH_URL: env.BETTER_AUTH_URL,

  // OAuth
  GOOGLE_CLIENT_ID: env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: env.GOOGLE_CLIENT_SECRET,

  // APIs (server-side only)
  OPENROUTER_API_KEY: env.OPENROUTER_API_KEY,
  OPENAI_API_KEY: env.OPENAI_API_KEY,

  // External services
  RESEND_API_KEY: env.RESEND_API_KEY,
  AWS_ACCESS_KEY_ID: env.AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY: env.AWS_SECRET_ACCESS_KEY,
  AWS_REGION: env.AWS_REGION,
  AWS_S3_BUCKET: env.AWS_S3_BUCKET,

  // Monitoring
  SENTRY_DSN: env.SENTRY_DSN,
  REDIS_URL: env.REDIS_URL,

  // Authentication alternatives
  CLERK_SECRET_KEY: env.CLERK_SECRET_KEY,
  CLERK_PUBLISHABLE_KEY: env.CLERK_PUBLISHABLE_KEY,
};

// Client-side environment variables (exposed to browser)
export const publicEnv = {
  // App
  NEXT_PUBLIC_APP_URL: env.NEXT_PUBLIC_APP_URL,

  // AI Configuration
  OPENROUTER_MODEL: (env as any).OPENROUTER_MODEL || 'openai/gpt-5-mini',

  // Analytics
  NEXT_PUBLIC_ANALYTICS_ID: (env as any).NEXT_PUBLIC_ANALYTICS_ID,

  // Feature flags
  NODE_ENV: env.NODE_ENV,
  PORT: env.PORT,
};

// Export for convenience
export default env;