import { PlushieGeneration, GenerationSettings } from "@/types/plushie";

// Image validation utilities
export const IMAGE_TYPES = {
  JPEG: 'image/jpeg',
  PNG: 'image/png',
  WEBP: 'image/webp',
  GIF: 'image/gif',
} as const;

export const ACCEPTED_IMAGE_TYPES = Object.values(IMAGE_TYPES);
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_DIMENSION = 4096; // 4K
export const MIN_DIMENSION = 64;

export interface ImageValidationResult {
  isValid: boolean;
  errors: string[];
  file?: File;
  dimensions?: { width: number; height: number };
}

export async function validateImageFile(file: File): Promise<ImageValidationResult> {
  const errors: string[] = [];

  // Check file type
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type as any)) {
    errors.push(`Invalid file type: ${file.type}. Accepted formats: JPG, PNG, WebP, GIF`);
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    errors.push(`File size too large: ${(file.size / 1024 / 1024).toFixed(2)}MB. Maximum size: 10MB`);
  }

  if (file.size === 0) {
    errors.push('File is empty');
  }

  // Check image dimensions
  const dimensions = await getImageDimensions(file);

  if (!dimensions) {
    errors.push('Unable to read image dimensions');
    return { isValid: false, errors };
  }

  if (dimensions.width < MIN_DIMENSION || dimensions.height < MIN_DIMENSION) {
    errors.push(`Image too small: ${dimensions.width}x${dimensions.height}. Minimum size: 64x64 pixels`);
  }

  if (dimensions.width > MAX_DIMENSION || dimensions.height > MAX_DIMENSION) {
    errors.push(`Image too large: ${dimensions.width}x${dimensions.height}. Maximum size: 4096x4096 pixels`);
  }

  // Check if image is square (optional, for better results)
  const aspectRatio = dimensions.width / dimensions.height;
  if (aspectRatio < 0.5 || aspectRatio > 2) {
    errors.push('Very wide or tall images may not work well. Square or slightly rectangular images are recommended.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    file,
    dimensions,
  };
}

export async function getImageDimensions(file: File): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const dimensions = { width: img.width, height: img.height };
      URL.revokeObjectURL(url);
      resolve(dimensions);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };

    img.src = url;
  });
}

// File upload utilities
export async function uploadFile(file: File, uploadUrl: string, additionalData?: Record<string, any>): Promise<{ url: string; fileName: string }> {
  const formData = new FormData();
  formData.append('file', file);

  if (additionalData) {
    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, JSON.stringify(value));
    });
  }

  try {
    const response = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const result = await response.json();
    return {
      url: result.url,
      fileName: file.name,
    };
  } catch (error) {
    throw new Error(`Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Image processing utilities
export function generateThumbnail(file: File, maxWidth: number = 200, maxHeight: number = 200): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      try {
        if (!ctx) {
          throw new Error('Could not get canvas context');
        }

        // Calculate dimensions maintaining aspect ratio
        let { width, height } = img;
        const aspectRatio = width / height;

        if (width > height) {
          width = Math.min(width, maxWidth);
          height = width / aspectRatio;
        } else {
          height = Math.min(height, maxHeight);
          width = height * aspectRatio;
        }

        canvas.width = width;
        canvas.height = height;

        // Draw and return thumbnail
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to create thumbnail'));
          }
        }, 'image/jpeg', 0.8);
      } catch (error) {
        URL.revokeObjectURL(url);
        reject(error);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

export function generatePreviewUrl(file: File): string {
  return URL.createObjectURL(file);
}

export function revokePreviewUrl(url: string): void {
  URL.revokeObjectURL(url);
}

// File size formatting
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Generation settings utilities
export function createGenerationSettings(
  style: string,
  size: string,
  detailLevel: string,
  qualityLevel: string,
  customization: any
): GenerationSettings {
  return {
    size: size as any,
    colors: [], // Will be populated by AI analysis
    details: detailLevel as any,
    customization: {
      addAccessories: customization.addAccessories || false,
      clothingStyle: customization.clothingStyle || 'none',
      backgroundRemoval: customization.backgroundRemoval || false,
      qualityLevel: qualityLevel as any,
    },
  };
}

// URL generation for mock/placerholder images
export function generatePlaceholderUrl(width: number, height: number, text?: string): string {
  const baseUrl = 'https://via.placeholder.com';
  const size = `${width}x${height}`;
  const colors = '8B5CF6/FFFFFF'; // Purple background with white text
  const label = text ? encodeURIComponent(text) : 'Preview';

  return `${baseUrl}/${size}/${colors}?text=${label}`;
}

// Download utilities
export function downloadImage(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadImageAsBlob(url: string): Promise<Blob> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }
    return await response.blob();
  } catch (error) {
    throw new Error(`Download failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Image comparison utilities
export function createComparisonImageUrl(originalUrl: string, plushieUrl: string): string {
  // This would typically be implemented on the backend
  // For now, return the plushie URL
  return plushieUrl;
}

// Error handling utilities
export class ImageProcessingError extends Error {
  constructor(message: string, public code: string) {
    super(message);
    this.name = 'ImageProcessingError';
  }
}

export const ERROR_CODES = {
  INVALID_FILE_TYPE: 'INVALID_FILE_TYPE',
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  INVALID_DIMENSIONS: 'INVALID_DIMENSIONS',
  UPLOAD_FAILED: 'UPLOAD_FAILED',
  PROCESSING_FAILED: 'PROCESSING_FAILED',
  NETWORK_ERROR: 'NETWORK_ERROR',
} as const;

export function getErrorMessage(error: unknown): string {
  if (error instanceof ImageProcessingError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}