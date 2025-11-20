import { PlushieStyle, PlushieSize, DetailLevel, QualityLevel, GenerationStatus, ProgressStage } from "@/types/plushie";

// App constants
export const APP_NAME = 'PoshAI';
export const APP_DESCRIPTION = 'Transform your photos into custom plushie designs with AI';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_ENDPOINTS = {
  GENERATIONS: '/api/generations',
  UPLOAD: '/api/upload',
  GENERATE: '/api/generate',
  DOWNLOAD: '/api/download',
  USER: '/api/user',
} as const;

// File upload limits
export const UPLOAD_LIMITS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_FILES: 5,
  ACCEPTED_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  MIN_DIMENSION: 64,
  MAX_DIMENSION: 4096,
} as const;

// Generation settings
export const GENERATION_SETTINGS = {
  DEFAULT_STYLE: 'cute-anime' as PlushieStyle,
  DEFAULT_SIZE: 'medium' as PlushieSize,
  DEFAULT_DETAIL_LEVEL: 'detailed' as DetailLevel,
  DEFAULT_QUALITY_LEVEL: 'premium' as QualityLevel,
  MAX_RETRY_ATTEMPTS: 3,
  TIMEOUT_MS: 5 * 60 * 1000, // 5 minutes
} as const;

// Style configurations
export const STYLE_CONFIGS = {
  'cute-anime': {
    name: 'Cute Anime',
    description: 'Adorable anime-style plushie with big eyes and kawaii features',
    icon: 'sparkles',
    estimatedTime: '45-90 seconds',
    priceMultiplier: 1.0,
  },
  'realistic': {
    name: 'Realistic',
    description: 'Lifelike plushie with realistic textures and proportions',
    icon: 'camera',
    estimatedTime: '60-120 seconds',
    priceMultiplier: 1.2,
  },
  'cartoon': {
    name: 'Cartoon',
    description: 'Fun cartoon-style with bold lines and vibrant colors',
    icon: 'palette',
    estimatedTime: '30-60 seconds',
    priceMultiplier: 0.8,
  },
  'chibi': {
    name: 'Chibi',
    description: 'Super cute chibi version with exaggerated features',
    icon: 'heart',
    estimatedTime: '35-70 seconds',
    priceMultiplier: 0.9,
  },
  'minimalist': {
    name: 'Minimalist',
    description: 'Simple, clean design with minimal details',
    icon: 'star',
    estimatedTime: '20-40 seconds',
    priceMultiplier: 0.7,
  },
  'artistic': {
    name: 'Artistic',
    description: 'Creative artistic interpretation with unique styling',
    icon: 'brush',
    estimatedTime: '50-100 seconds',
    priceMultiplier: 1.1,
  },
} as const;

// Size pricing
export const SIZE_PRICING = {
  small: 0,      // 6-8 inches
  medium: 10,    // 10-12 inches
  large: 20,     // 14-16 inches
  'extra-large': 35, // 18+ inches
} as const;

// Detail level pricing
export const DETAIL_PRICING = {
  simple: 0,
  detailed: 5,
  'ultra-detailed': 15,
} as const;

// Quality level pricing
export const QUALITY_PRICING = {
  standard: 0,
  premium: 10,
  ultra: 25,
} as const;

// Generation status configurations
export const STATUS_CONFIG = {
  uploading: {
    label: 'Uploading',
    color: 'blue',
    icon: 'upload',
    description: 'Uploading your image to our servers',
  },
  processing: {
    label: 'Processing',
    color: 'yellow',
    icon: 'brain',
    description: 'AI is analyzing your image',
  },
  generating: {
    label: 'Generating',
    color: 'purple',
    icon: 'sparkles',
    description: 'Creating your plushie design',
  },
  completed: {
    label: 'Completed',
    color: 'green',
    icon: 'check-circle',
    description: 'Your plushie is ready!',
  },
  failed: {
    label: 'Failed',
    color: 'red',
    icon: 'x-circle',
    description: 'Generation failed. Please try again.',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'gray',
    icon: 'ban',
    description: 'Generation was cancelled',
  },
} as const;

// Progress stages
export const PROGRESS_STAGES = {
  uploading: { label: 'Uploading', weight: 10 },
  analyzing: { label: 'Analyzing', weight: 15 },
  processing: { label: 'Processing', weight: 25 },
  generating: { label: 'Generating', weight: 40 },
  finalizing: { label: 'Finalizing', weight: 10 },
} as const;

// Gallery settings
export const GALLERY_SETTINGS = {
  ITEMS_PER_PAGE: 12,
  MAX_UPLOAD_SIZE: 50 * 1024 * 1024, // 50MB for gallery uploads
  SUPPORTED_FORMATS: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
  THUMBNAIL_SIZE: { width: 300, height: 300 },
  PREVIEW_SIZE: { width: 800, height: 800 },
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  GENERATION_SETTINGS: 'poshai_generation_settings',
  USER_PREFERENCES: 'poshai_user_preferences',
  GALLERY_VIEW_MODE: 'poshai_gallery_view_mode',
  SELECTED_STYLE: 'poshai_selected_style',
  DARK_MODE: 'poshai_dark_mode',
} as const;

// User preferences defaults
export const USER_PREFERENCES = {
  autoSave: true,
  highQuality: true,
  showTips: true,
  emailNotifications: false,
  defaultStyle: 'cute-anime' as PlushieStyle,
  defaultSize: 'medium' as PlushieSize,
  defaultQuality: 'premium' as QualityLevel,
} as const;

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection error. Please check your internet connection.',
  UPLOAD_FAILED: 'Upload failed. Please try again.',
  FILE_TOO_LARGE: `File size exceeds ${UPLOAD_LIMITS.MAX_FILE_SIZE / 1024 / 1024}MB limit.`,
  INVALID_FILE_TYPE: 'Invalid file type. Please upload JPG, PNG, WebP, or GIF images.',
  GENERATION_FAILED: 'Generation failed. Please try again with different settings.',
  SESSION_EXPIRED: 'Your session has expired. Please sign in again.',
  INSUFFICIENT_CREDITS: 'Insufficient credits. Please upgrade your plan.',
  SERVER_ERROR: 'Server error. Please try again later.',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  UPLOAD_SUCCESS: 'Image uploaded successfully!',
  GENERATION_STARTED: 'Generation started! This may take a few minutes.',
  GENERATION_COMPLETE: 'Your plushie is ready!',
  SAVED_SUCCESSFULLY: 'Saved successfully!',
  DELETED_SUCCESSFULLY: 'Deleted successfully!',
  UPDATED_SUCCESSFULLY: 'Updated successfully!',
} as const;

// Loading messages
export const LOADING_MESSAGES = {
  UPLOADING: 'Uploading your image...',
  ANALYZING: 'Analyzing image features...',
  PROCESSING: 'Processing image data...',
  GENERATING: 'Creating your plushie...',
  FINALIZING: 'Applying final touches...',
  SAVING: 'Saving your work...',
  LOADING: 'Loading...',
} as const;

// Time format utilities
export const TIME_FORMATS = {
  SECONDS: 'seconds',
  MINUTES: 'minutes',
  HOURS: 'hours',
  DAYS: 'days',
} as const;

// Social sharing
export const SOCIAL_SHARE = {
  TWITTER_URL: 'https://twitter.com/intent/tweet',
  FACEBOOK_URL: 'https://www.facebook.com/sharer/sharer.php',
  LINKEDIN_URL: 'https://www.linkedin.com/sharing/share-offsite/',
  DEFAULT_MESSAGE: 'Check out this amazing plushie design created with PoshAI!',
} as const;

// Feature flags (for future use)
export const FEATURE_FLAGS = {
  BATCH_PROCESSING: false,
  ADVANCED_EDITING: false,
  VIDEO_GENERATION: false,
  THREE_D_PREVIEW: false,
  COLLABORATIVE_EDITING: false,
} as const;

// Development and testing
export const DEV_CONFIG = {
  MOCK_API: process.env.NODE_ENV === 'development',
  DEBUG_MODE: process.env.NODE_ENV === 'development',
  SLOW_MODE: false, // Set to true to simulate slow operations
  ERROR_SIMULATION: false, // Set to true to simulate random errors
} as const;

// Rate limiting
export const RATE_LIMITS = {
  GENERATIONS_PER_HOUR: 10,
  GENERATIONS_PER_DAY: 50,
  UPLOADS_PER_HOUR: 20,
  API_REQUESTS_PER_MINUTE: 100,
} as const;

// Cache settings
export const CACHE_SETTINGS = {
  GALLERY_CACHE_TTL: 5 * 60 * 1000, // 5 minutes
  USER_DATA_CACHE_TTL: 15 * 60 * 1000, // 15 minutes
  GENERATION_CACHE_TTL: 30 * 60 * 1000, // 30 minutes
} as const;