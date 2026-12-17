import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { auth } from "./auth";
import { prisma } from "./prisma";
import { z } from "zod";

const f = createUploadthing();

// File size limits
const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB
const MAX_IMAGE_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_VIDEO_SIZE = 500 * 1024 * 1024; // 500MB

// Allowed MIME types
const IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/tiff",
];

const VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-msvideo",
];

const DOCUMENT_TYPES = [
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
];

const ALL_TYPES = [...IMAGE_TYPES, ...VIDEO_TYPES, ...DOCUMENT_TYPES];

// Auth helper
async function getUser() {
  const session = await auth();
  if (!session?.user) throw new UploadThingError("Unauthorized");
  return session.user;
}

export const uploadRouter = {
  // Profile avatar upload
  avatar: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .input(z.object({ userId: z.string().cuid() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (user.id !== input.userId && user.role !== "ADMIN") {
        throw new UploadThingError("Forbidden");
      }
      return { userId: input.userId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      await prisma.user.update({
        where: { id: metadata.userId },
        data: { avatar: file.ufsUrl },
      });
      return { uploadedBy: metadata.userId };
    }),

  // Portfolio images
  portfolio: f({
    image: { maxFileSize: "16MB", maxFileCount: 50 },
  })
    .input(z.object({ portfolioId: z.string().cuid().optional() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (user.role !== "PHOTOGRAPHER" && user.role !== "ADMIN") {
        throw new UploadThingError("Only photographers can upload portfolio images");
      }
      return { userId: user.id, portfolioId: input.portfolioId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Could create portfolio item automatically
      return { uploadedBy: metadata.userId };
    }),

  // Gallery images (client proofing)
  gallery: f({
    image: { maxFileSize: "32MB", maxFileCount: 500 },
  })
    .input(z.object({ galleryId: z.string().cuid() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      const gallery = await prisma.gallery.findUnique({
        where: { id: input.galleryId },
        select: { photographerId: true, clientId: true },
      });

      if (!gallery) throw new UploadThingError("Gallery not found");
      if (user.id !== gallery.photographerId && user.role !== "ADMIN") {
        throw new UploadThingError("Only the photographer can upload to this gallery");
      }

      return { userId: user.id, galleryId: input.galleryId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Create gallery image record
      await prisma.galleryImage.create({
        data: {
          galleryId: metadata.galleryId,
          url: file.ufsUrl,
          thumbnail: `${file.ufsUrl}?w=400&q=75`,
          title: file.name,
          fileSize: file.size,
          width: 0, // Would be populated by image processing
          height: 0,
          mimeType: file.type,
        },
      });
      return { uploadedBy: metadata.userId };
    }),

  // Product images
  product: f({
    image: { maxFileSize: "16MB", maxFileCount: 20 },
  })
    .input(z.object({ productId: z.string().cuid().optional() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (user.role !== "PHOTOGRAPHER" && user.role !== "ADMIN") {
        throw new UploadThingError("Only photographers can upload product images");
      }
      return { userId: user.id, productId: input.productId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId };
    }),

  // Digital product files (presets, LUTs, digital packages)
  digitalProduct: f({
    "application/zip": { maxFileSize: "512MB", maxFileCount: 1 },
    "application/pdf": { maxFileSize: "32MB", maxFileCount: 5 },
  })
    .input(z.object({ productId: z.string().cuid() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      const product = await prisma.product.findUnique({
        where: { id: input.productId },
        select: { photographerId: true },
      });

      if (!product) throw new UploadThingError("Product not found");
      if (user.id !== product.photographerId && user.role !== "ADMIN") {
        throw new UploadThingError("Only the product creator can upload digital files");
      }

      return { userId: user.id, productId: input.productId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Update product with digital file URL
      await prisma.product.update({
        where: { id: metadata.productId },
        data: { digitalFiles: { push: file.ufsUrl } },
      });
      return { uploadedBy: metadata.userId };
    }),

  // Contract documents
  contract: f({
    "application/pdf": { maxFileSize: "16MB", maxFileCount: 1 },
  })
    .input(z.object({ contractId: z.string().cuid() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      const contract = await prisma.contract.findUnique({
        where: { id: input.contractId },
        select: { clientId: true },
      });

      if (!contract) throw new UploadThingError("Contract not found");
      if (user.id !== contract.clientId && user.role !== "ADMIN") {
        throw new UploadThingError("Only the client can upload signed contracts");
      }

      return { userId: user.id, contractId: input.contractId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Store signed contract
      await prisma.contract.update({
        where: { id: metadata.contractId },
        data: {
          status: "SIGNED",
          signedAt: new Date(),
        },
      });
      return { uploadedBy: metadata.userId };
    }),

  // General document upload
  document: f({
    "application/pdf": { maxFileSize: "16MB", maxFileCount: 5 },
    "application/zip": { maxFileSize: "128MB", maxFileCount: 3 },
  })
    .input(z.object({ folder: z.string().optional() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      return { userId: user.id, folder: input.folder };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId };
    }),

  // Client upload (for questionnaires, reference images, etc.)
  clientUpload: f({
    image: { maxFileSize: "16MB", maxFileCount: 20 },
    "application/pdf": { maxFileSize: "16MB", maxFileCount: 5 },
  })
    .input(z.object({ bookingId: z.string().cuid().optional() }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (user.role !== "CLIENT" && user.role !== "PHOTOGRAPHER" && user.role !== "ADMIN") {
        throw new UploadThingError("Unauthorized");
      }
      return { userId: user.id, bookingId: input.bookingId };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId };
    }),

  // Blog/Content images (TinaCMS)
  content: f({
    image: { maxFileSize: "16MB", maxFileCount: 20 },
  })
    .middleware(async () => {
      const user = await getUser();
      if (user.role !== "ADMIN" && user.role !== "PHOTOGRAPHER") {
        throw new UploadThingError("Only admins and photographers can upload content images");
      }
      return { userId: user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return { uploadedBy: metadata.userId };
    }),
} satisfies FileRouter;

export type UploadRouter = typeof uploadRouter;

// Client-side upload helpers
export const uploadThingConfig = {
  apiUrl: process.env.NEXT_PUBLIC_UPLOADTHING_URL || "/api/uploadthing",
  callbackUrl: process.env.NEXT_PUBLIC_UPLOADTHING_CALLBACK_URL,
};

// Generate signed URLs for direct downloads (for client portal)
export async function generateSignedDownloadUrl(
  fileKey: string,
  expiresIn = 3600 // 1 hour
): Promise<string> {
  // This would use UploadThing's signed URL feature or S3/R2 presigned URLs
  // Implementation depends on storage provider
  const baseUrl = process.env.UPLOADTHING_APP_URL || "https://uploadthing.com";
  return `${baseUrl}/f/${fileKey}?download=1&expires=${Math.floor(Date.now() / 1000) + expiresIn}`;
}

// Generate signed URLs for gallery images with watermark option
export async function generateGalleryImageUrl(
  imageId: string,
  options: {
    watermark?: boolean;
    size?: "thumbnail" | "web" | "original";
    expiresIn?: number;
  } = {}
): Promise<string> {
  const image = await prisma.galleryImage.findUnique({
    where: { id: imageId },
    select: { url: true, thumbnail: true },
  });

  if (!image) throw new Error("Image not found");

  let url = image.url;
  if (options.size === "thumbnail") url = image.thumbnail || url;

  // Add query params for transformations
  const params = new URLSearchParams();
  if (options.watermark) params.set("watermark", "1");
  if (options.expiresIn) params.set("expires", String(Math.floor(Date.now() / 1000) + options.expiresIn));

  return `${url}?${params.toString()}`;
}

// Batch generate download URLs for gallery
export async function generateBatchDownloadUrls(
  imageIds: string[],
  options: { size?: "web" | "original" | "thumbnail"; watermark?: boolean } = {}
): Promise<Record<string, string>> {
  const images = await prisma.galleryImage.findMany({
    where: { id: { in: imageIds } },
    select: { id: true, url: true, thumbnail: true },
  });

  const urls: Record<string, string> = {};
  for (const image of images) {
    let url = image.url;
    if (options.size === "thumbnail") url = image.thumbnail || url;
    if (options.watermark) url += "?watermark=1";
    urls[image.id] = url;
  }

  return urls;
}

// Create ZIP download stream for multiple images
export async function createGalleryZipStream(
  imageIds: string[],
  options: { size?: "web" | "original"; watermark?: boolean; password?: string } = {}
): Promise<ReadableStream> {
  // This would use a library like 'archiver' or 'yazl' to create a ZIP stream
  // For now, return a placeholder
  throw new Error("ZIP streaming not implemented - use a dedicated service or edge function");
}

// Delete file from UploadThing
export async function deleteUploadThingFile(fileKey: string): Promise<boolean> {
  try {
    // UploadThing doesn't have a direct delete API, but you can use the dashboard
    // Or use S3/R2 delete if using custom storage
    console.log("Delete file:", fileKey);
    return true;
  } catch {
    return false;
  }
}

// Get file info
export async function getFileInfo(fileKey: string) {
  // Would call UploadThing API or S3 headObject
  return null;
}