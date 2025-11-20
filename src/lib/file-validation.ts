import { z } from 'zod';
import sharp from 'sharp';

// File validation schema
export const fileValidationSchema = z.object({
  name: z.string().min(1).max(255),
  type: z.string().regex(/^[a-zA-Z0-9/._-]+$/, 'Invalid file name'),
  size: z.number().min(0).max(10 * 1024 * 1024), // 10MB max
  mimeType: z.string(),
  lastModified: z.number(),
});

// Allowed MIME types for image upload
export const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

// Allowed file extensions
export const ALLOWED_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.svg',
]);

// Minimum and maximum image dimensions
export const IMAGE_DIMENSIONS = {
  MIN_WIDTH: 100,
  MIN_HEIGHT: 100,
  MAX_WIDTH: 8192, // 8K
  MAX_HEIGHT: 8192, // 8K
  MAX_ASPECT_RATIO: 4, // 4:1 max aspect ratio
  MIN_ASPECT_RATIO: 0.25, // 1:4 min aspect ratio
};

// File size limits (in bytes)
export const FILE_SIZE_LIMITS = {
  MIN: 100, // 100 bytes
  MAX: 10 * 1024 * 1024, // 10MB
  RECOMMENDED: 5 * 1024 * 1024, // 5MB
};

// Exif data structure for image metadata
interface ImageMetadata {
  width?: number;
  height?: number;
  format?: string;
  hasAlpha?: boolean;
  orientation?: number;
  colorSpace?: string;
  density?: number;
}

// Validate file extension
export function validateFileExtension(filename: string): boolean {
  const ext = filename.toLowerCase().slice(filename.lastIndexOf('.'));
  return ALLOWED_EXTENSIONS.has(ext);
}

// Validate MIME type
export function validateMimeType(mimeType: string): boolean {
  return ALLOWED_MIME_TYPES.has(mimeType);
}

// Validate file size
export function validateFileSize(size: number): { valid: boolean; error?: string } {
  if (size < FILE_SIZE_LIMITS.MIN) {
    return {
      valid: false,
      error: `File size must be at least ${FILE_SIZE_LIMITS.MIN} bytes`
    };
  }

  if (size > FILE_SIZE_LIMITS.MAX) {
    return {
      valid: false,
      error: `File size cannot exceed ${FILE_SIZE_LIMITS.MAX / 1024 / 1024}MB`
    };
  }

  return { valid: true };
}

// Validate image dimensions
export function validateImageDimensions(width: number, height: number): { valid: boolean; error?: string } {
  if (width < IMAGE_DIMENSIONS.MIN_WIDTH || height < IMAGE_DIMENSIONS.MIN_HEIGHT) {
    return {
      valid: false,
      error: `Image must be at least ${IMAGE_DIMENSIONS.MIN_WIDTH}x${IMAGE_DIMENSIONS.MIN_HEIGHT}px`
    };
  }

  if (width > IMAGE_DIMENSIONS.MAX_WIDTH || height > IMAGE_DIMENSIONS.MAX_HEIGHT) {
    return {
      valid: false,
      error: `Image dimensions cannot exceed ${IMAGE_DIMENSIONS.MAX_WIDTH}x${IMAGE_DIMENSIONS.MAX_HEIGHT}px`
    };
  }

  const aspectRatio = width / height;
  if (aspectRatio > IMAGE_DIMENSIONS.MAX_ASPECT_RATIO || aspectRatio < IMAGE_DIMENSIONS.MIN_ASPECT_RATIO) {
    return {
      valid: false,
      error: `Image aspect ratio must be between ${IMAGE_DIMENSIONS.MIN_ASPECT_RATIO} and ${IMAGE_DIMENSIONS.MAX_ASPECT_RATIO}`
    };
  }

  return { valid: true };
}

// Check for potential malicious file signatures
export function validateFileSignature(buffer: Buffer): { valid: boolean; error?: string } {
  // Check for suspicious patterns that might indicate embedded scripts
  const fileContent = buffer.toString('binary');

  // Common malicious patterns to check
  const maliciousPatterns = [
    /<script/i,
    /javascript:/i,
    /vbscript:/i,
    /<%/i,
    /_blank/i,
    /autodefine/i,
    /xmlhttprequest/i,
    /activexobject/i,
    /shell_exec/i,
    /eval\s*\(/i,
    /system\s*\(/i,
    /subprocess\s*\(/i,
    /fs\.require/i,
    /import\s+fs/i,
    /import\s+child_process/i,
  ];

  for (const pattern of maliciousPatterns) {
    if (pattern.test(fileContent)) {
      return {
        valid: false,
        error: 'File contains potentially malicious code'
      };
    }
  }

  return { valid: true };
}

// Detect if file is actually an image by checking magic numbers
export function detectImageType(buffer: Buffer): { valid: boolean; mimeType?: string; error?: string } {
  const signatures = [
    { bytes: [0xFF, 0xD8, 0xFF], ext: '.jpg', mime: 'image/jpeg' },
    { bytes: [0x89, 0x50, 0x4E, 0x47], ext: '.png', mime: 'image/png' },
    { bytes: [0x47, 0x49, 0x46, 0x38], ext: '.gif', mime: 'image/gif' },
    {bytes: [0x3C, 0x73, 0x76, 0x67], ext: '.svg', mime: 'image/svg+xml' },
    { bytes: [0x52, 0x49, 0x46, 0x46], ext: '.webp', mime: 'image/webp' },
    { bytes: [0x42, 0x4D], ext: '.bmp', mime: 'image/bmp' },
  ];

  for (const sig of signatures) {
    if (sig.bytes.every((byte, index) => buffer[index] === byte)) {
      return { valid: true, mimeType: sig.mime };
    }
  }

  return { valid: false, error: 'File does not appear to be a valid image' };
}

// Comprehensive file validation
export async function validateUploadFile(
  file: File | Buffer,
  options: {
    checkDimensions?: boolean;
    checkExif?: boolean;
    scanForMalware?: boolean;
  } = {}
): Promise<{ valid: boolean; errors: string[]; metadata?: ImageMetadata }> {
  const errors: string[] = [];
  const metadata: ImageMetadata = {};
  let fileBuffer: Buffer;

  // Convert File to Buffer for analysis
  if (file instanceof File) {
    fileBuffer = Buffer.from(await file.arrayBuffer());
  } else {
    fileBuffer = file;
  }

  // Basic file validation
  if (file instanceof File) {
    // Validate filename
    if (!file.name || typeof file.name !== 'string') {
      errors.push('Invalid file name');
    } else {
      if (!validateFileExtension(file.name)) {
        errors.push(`File extension not allowed. Allowed: ${Array.from(ALLOWED_EXTENSIONS).join(', ')}`);
      }
    }

    // Validate file size
    const sizeValidation = validateFileSize(file.size);
    if (!sizeValidation.valid) {
      errors.push(sizeValidation.error!);
    }

    // Validate MIME type
    if (file.type && !validateMimeType(file.type)) {
      errors.push(`MIME type not allowed: ${file.type}`);
    }
  }

  // Check for malicious content
  if (options.scanForMalware !== false) {
    const signatureCheck = validateFileSignature(fileBuffer);
    if (!signatureCheck.valid) {
      errors.push(signatureCheck.error!);
    }
  }

  // Validate actual file type
  const typeCheck = detectImageType(fileBuffer);
  if (!typeCheck.valid) {
    errors.push(typeCheck.error || 'Invalid image file format');
  }

  // Check image dimensions if requested
  if (options.checkDimensions !== false) {
    try {
      const imageInfo = await sharp(fileBuffer).metadata();
      if (imageInfo.width && imageInfo.height) {
        metadata.width = imageInfo.width;
        metadata.height = imageInfo.height;
        metadata.format = imageInfo.format;
        metadata.hasAlpha = imageInfo.hasAlpha;
        metadata.orientation = imageInfo.orientation;
        metadata.colorSpace = imageInfo.space || 'srgb';
        metadata.density = imageInfo.density || 72;

        const dimensionValidation = validateImageDimensions(imageInfo.width, imageInfo.height);
        if (!dimensionValidation.valid) {
          errors.push(dimensionValidation.error!);
        }
      }
    } catch (error) {
      errors.push('Unable to validate image dimensions - file may be corrupted');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    metadata
  };
}

// Sanitize filename
export function sanitizeFilename(filename: string): string {
  // Remove directory traversal attempts
  const sanitized = filename
    .replace(/\\/g, '_')
    .replace(/\.\./g, '_')
    .replace(/-/g, '_')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .toLowerCase();

  // Ensure it has an extension
  const ext = filename.toLowerCase().slice(filename.lastIndexOf('.'));
  if (ext && !sanitized.endsWith(ext)) {
    return `${sanitized}${ext}`;
  }

  return sanitized;
}

// Generate unique filename to prevent overwrites
export function generateUniqueFilename(originalName: string): string {
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 8);
  const ext = originalName.toLowerCase().slice(originalName.lastIndexOf('.'));
  const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.'));

  const sanitizedName = sanitizeFilename(nameWithoutExt);

  return `${sanitizedName}_${timestamp}_${randomString}${ext}`;
}

// Validate file for potential PII (Personally Identifiable Information)
export function checkForPII(content: Buffer): { hasPII: boolean; flaggedContent: string[] } {
  const flaggedContent: string[] = [];
  const contentStr = content.toString('binary').toLowerCase();

  // Common PII patterns
  const piiPatterns = [
    { pattern: /\b\d{3}-\d{2}-\d{4}\b/g, type: 'SSN' },
    { pattern: /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, type: 'Credit Card' },
    { pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, type: 'Email' },
    { pattern: /\b\d{3}-\d{3}-\d{4}\b/g, type: 'Phone' },
    { pattern: /\b(street|ave|road|lane|drive|boulevard|court|plaza|parkway)\b.*\d+/gi, type: 'Address' },
    { pattern: /\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s*\d{4}\b/gi, type: 'Date' },
    { pattern: /\b(password|secret|token|key|auth)\s*[:=]\s*\S+/gi, type: 'Credential' },
  ];

  for (const { pattern, type } of piiPatterns) {
    const matches = contentStr.match(pattern);
    if (matches) {
      flaggedContent.push(`${type}: ${matches[0]}`);
    }
  }

  return {
    hasPII: flaggedContent.length > 0,
    flaggedContent
  };
}

// Export validation functions for easy testing
export const fileValidators = {
  extension: validateFileExtension,
  mimeType: validateMimeType,
  size: validateFileSize,
  dimensions: validateImageDimensions,
  signature: validateFileSignature,
  imageType: detectImageType,
  pii: checkForPII,
};