export interface PlushieGeneration {
  id: string;
  userId: string;
  originalImageUrl: string;
  plushieImageUrl?: string;
  status: GenerationStatus;
  style: PlushieStyle;
  settings: GenerationSettings;
  metadata: GenerationMetadata;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface GenerationSettings {
  size: PlushieSize;
  colors: string[];
  details: DetailLevel;
  customization: CustomizationOptions;
}

export interface CustomizationOptions {
  addAccessories: boolean;
  clothingStyle?: ClothingStyle;
  backgroundRemoval: boolean;
  qualityLevel: QualityLevel;
}

export interface GenerationMetadata {
  originalFileName: string;
  fileSize: number;
  dimensions: {
    width: number;
    height: number;
  };
  processingTime?: number;
  generationId: string;
}

export type GenerationStatus =
  | 'uploading'
  | 'processing'
  | 'generating'
  | 'completed'
  | 'failed'
  | 'cancelled';

export type PlushieStyle =
  | 'cute-anime'
  | 'realistic'
  | 'cartoon'
  | 'chibi'
  | 'minimalist'
  | 'artistic';

export type PlushieSize =
  | 'small'     // 6-8 inches
  | 'medium'    // 10-12 inches
  | 'large'     // 14-16 inches
  | 'extra-large'; // 18+ inches

export type DetailLevel =
  | 'simple'
  | 'detailed'
  | 'ultra-detailed';

export type ClothingStyle =
  | 'casual'
  | 'formal'
  | 'traditional'
  | 'fantasy'
  | 'sportswear'
  | 'none';

export type QualityLevel =
  | 'standard'
  | 'premium'
  | 'ultra';

export interface GenerationRequest {
  originalImage: File;
  style: PlushieStyle;
  settings: GenerationSettings;
}

export interface GenerationProgress {
  stage: ProgressStage;
  progress: number; // 0-100
  message: string;
  estimatedTimeRemaining?: number; // in seconds
}

export type ProgressStage =
  | 'uploading'
  | 'analyzing'
  | 'processing'
  | 'generating'
  | 'finalizing'
  | 'complete'
  | 'error';

export interface GenerationHistory {
  items: PlushieGeneration[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface GalleryFilter {
  status?: GenerationStatus[];
  style?: PlushieStyle[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  sortBy?: 'createdAt' | 'updatedAt' | 'fileSize';
  sortOrder?: 'asc' | 'desc';
}

// API Response Types
export interface GenerationResponse {
  generation: PlushieGeneration;
  success: boolean;
  message?: string;
}

export interface GenerationsListResponse {
  generations: PlushieGeneration[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface UploadResponse {
  url: string;
  fileName: string;
  fileSize: number;
  success: boolean;
  error?: string;
}