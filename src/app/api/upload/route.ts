import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { headers } from 'next/headers';
import { validateUploadFile, generateUniqueFilename, sanitizeFilename, checkForPII } from '@/lib/file-validation';
import { env } from '@/lib/env-validation';
import { auth } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { rateLimitMiddleware } from '@/lib/rate-limit-middleware';

// Maximum number of files per upload
const MAX_FILES_PER_UPLOAD = 10;

// Upload directory
const UPLOAD_DIR = path.join(process.cwd(), 'uploads');

// Ensure upload directory exists
async function ensureUploadDir() {
  try {
    await writeFile(path.join(UPLOAD_DIR, '.gitkeep'), '');
  } catch {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

// Schema for upload request validation
const uploadRequestSchema = z.object({
  files: z.array(z.any()).min(1).max(MAX_FILES_PER_UPLOAD),
  style: z.enum(['cute-anime', 'realistic', 'cartoon', 'chibi', 'minimalist', 'artistic']).default('cute-anime'),
  settings: z.object({
    size: z.enum(['small', 'medium', 'large', 'extra-large']).default('medium'),
    colors: z.array(z.string()).default([]),
    details: z.enum(['simple', 'detailed', 'ultra-detailed']).default('detailed'),
    customization: z.object({
      addAccessories: z.boolean().default(false),
      clothingStyle: z.enum(['casual', 'formal', 'traditional', 'fantasy', 'sportswear', 'none']).default('casual'),
      backgroundRemoval: z.boolean().default(true),
      qualityLevel: z.enum(['standard', 'premium', 'ultra']).default('premium'),
    }).default({
      addAccessories: false,
      clothingStyle: 'casual',
      backgroundRemoval: true,
      qualityLevel: 'premium',
    }),
  }),
});

// Error response helper
function createErrorResponse(message: string, status: number = 400) {
  return NextResponse.json(
    {
      success: false,
      error: message,
      timestamp: new Date().toISOString(),
    },
    { status }
  );
}

// Success response helper
function createSuccessResponse(data: any, status: number = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    },
    { status }
  );
}

// Rate limiting is now handled by the middleware

// Main upload handler
export async function POST(request: NextRequest) {
  try {
    // Apply rate limiting first
    const rateLimitResult = await rateLimitMiddleware(request, 'upload');
    if (!rateLimitResult.success && rateLimitResult.response) {
      return rateLimitResult.response;
    }

    // Authentication check
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return createErrorResponse('Authentication required', 401);
    }

    // Parse form data
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];

    // Parse additional data from form
    const uploadData = {
      style: formData.get('style') || 'cute-anime',
      settings: formData.get('settings') ? JSON.parse(formData.get('settings') as string) : {},
    };

    try {
      // Validate request data
      const validatedData = uploadRequestSchema.parse({
        files,
        ...uploadData
      });

      // Validate each file
      const uploadResults = [];
      const errors: string[] = [];

      for (let i = 0; i < validatedData.files.length; i++) {
        const file = validatedData.files[i];

        // Skip null/undefined values
        if (!file || !(file instanceof File)) {
          continue;
        }

        try {
          // Comprehensive file validation
          const validation = await validateUploadFile(file, {
            checkDimensions: true,
            checkExif: true,
            scanForMalware: true,
          });

          if (!validation.valid) {
            errors.push(`File "${file.name}": ${validation.errors.join(', ')}`);
            continue;
          }

          // Check for PII in file content
          const fileBuffer = Buffer.from(await file.arrayBuffer());
          const piiCheck = checkForPII(fileBuffer);

          if (piiCheck.hasPII) {
            console.warn('PII detected in file:', file.name, piiCheck.flaggedContent);
            errors.push(`File "${file.name}" contains potentially sensitive information`);
            continue;
          }

          // Generate unique filename
          const uniqueFilename = generateUniqueFilename(file.name);
          const sanitizedFilename = sanitizeFilename(uniqueFilename);
          const filePath = path.join(UPLOAD_DIR, sanitizedFilename);

          // Ensure upload directory exists
          await ensureUploadDir();

          // Write file to disk
          await writeFile(filePath, fileBuffer);

          // Add to results
          uploadResults.push({
            originalName: file.name,
            filename: sanitizedFilename,
            path: `/uploads/${sanitizedFilename}`,
            size: file.size,
            type: file.type,
            metadata: validation.metadata,
          });

        } catch (error) {
          console.error('File validation error:', error);
          errors.push(`Failed to validate file "${file.name}": ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }

      if (errors.length > 0) {
        return createErrorResponse(`Upload validation failed: ${errors.join('; ')}`);
      }

      // Success response
      return createSuccessResponse({
        message: 'Files uploaded successfully',
        files: uploadResults,
        uploadData: validatedData,
        totalFiles: uploadResults.length,
      });

    } catch (validationError) {
      if (validationError instanceof z.ZodError) {
        return createErrorResponse(`Validation error: ${validationError.issues.map(err => err.message).join(', ')}`);
      }
      return createErrorResponse('Invalid request data');
    }

  } catch (error) {
    console.error('Upload error:', error);
    return createErrorResponse('Internal server error during upload', 500);
  }
}

// Handle other HTTP methods
export async function GET() {
  return createErrorResponse('Method not allowed', 405);
}

export async function PUT() {
  return createErrorResponse('Method not allowed', 405);
}

export async function DELETE() {
  return createErrorResponse('Method not allowed', 405);
}

export async function PATCH() {
  return createErrorResponse('Method not allowed', 405);
}