import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Helper to get prisma with extended functionality
export const getPrisma = () => prisma;

// Transaction helper
export async function withTransaction<T>(
  callback: (tx: any) => Promise<T>
): Promise<T> {
  return prisma.$transaction(callback) as Promise<T>;
}

// Pagination helper
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export async function paginate<T>(
  model: any,
  params: PaginationParams,
  where?: any,
  include?: any
): Promise<PaginatedResult<T>> {
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(100, Math.max(1, params.limit ?? 20));
  const skip = (page - 1) * limit;
  const orderBy = params.sortBy ? { [params.sortBy]: params.sortOrder ?? "desc" } : undefined;

  const [data, total] = await Promise.all([
    model.findMany({
      where,
      include,
      skip,
      take: limit,
      orderBy,
    }),
    model.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

// Cursor-based pagination for infinite scroll
export interface CursorParams {
  cursor?: string;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export async function paginateWithCursor<T>(
  model: any,
  params: CursorParams,
  where?: any,
  include?: any
): Promise<{ data: T[]; nextCursor: string | null; hasMore: boolean }> {
  const limit = Math.min(100, Math.max(1, params.limit ?? 20));
  const orderBy = params.sortBy ? { [params.sortBy]: params.sortOrder ?? "desc" } : { createdAt: "desc" };

  const data = await model.findMany({
    where,
    include,
    take: limit + 1,
    cursor: params.cursor ? { id: params.cursor } : undefined,
    orderBy,
  });

  let nextCursor: string | null = null;
  let hasMore = false;

  if (data.length > limit) {
    const nextItem = data.pop();
    nextCursor = nextItem!.id;
    hasMore = true;
  }

  return { data, nextCursor, hasMore };
}

// Soft delete helper
export async function softDelete(model: any, id: string): Promise<void> {
  await model.update({
    where: { id },
    data: {
      status: "ARCHIVED",
      deletedAt: new Date(),
    },
  });
}

// Audit log helper
export async function createAuditLog(data: {
  userId?: string;
  action: string;
  entity: string;
  entityId: string;
  oldData?: any;
  newData?: any;
  ipAddress?: string;
  userAgent?: string;
}): Promise<void> {
  await prisma.auditLog.create({
    data: {
      userId: data.userId,
      action: data.action,
      entity: data.entity,
      entityId: data.entityId,
      oldData: data.oldData,
      newData: data.newData,
      ipAddress: data.ipAddress,
      userAgent: data.userAgent,
    },
  });
}

// Search helper
export function buildSearchFilter(search?: string, fields: string[] = []): any {
  if (!search || !fields.length) return {};

  const searchTerms = search.trim().split(/\s+/).filter(Boolean);
  if (!searchTerms.length) return {};

  return {
    OR: fields.map((field) => ({
      [field]: {
        contains: searchTerms.join(" "),
        mode: "insensitive" as const,
      },
    })),
  };
}

// Date range filter helper
export function buildDateRangeFilter(
  field: string,
  startDate?: Date | string,
  endDate?: Date | string
): any {
  const filter: any = {};
  
  if (startDate) {
    filter.gte = new Date(startDate);
  }
  if (endDate) {
    filter.lte = new Date(endDate);
  }
  
  return Object.keys(filter).length ? { [field]: filter } : {};
}

// Enum filter helper
export function buildEnumFilter<T extends string>(
  field: string,
  values: T[] | undefined
): any {
  if (!values || !values.length) return {};
  return values.length === 1 ? { [field]: values[0] } : { [field]: { in: values } };
}

// Numeric range filter helper
export function buildNumericFilter(
  field: string,
  min?: number,
  max?: number
): any {
  const filter: any = {};
  if (min !== undefined) filter.gte = min;
  if (max !== undefined) filter.lte = max;
  return Object.keys(filter).length ? { [field]: filter } : {};
}

// Build where clause from multiple filters
export function buildWhereClause(filters: Record<string, any>): any {
  const where: any = {};
  
  for (const [key, value] of Object.entries(filters)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value) && value.length === 0) continue;
    where[key] = value;
  }
  
  return Object.keys(where).length ? where : undefined;
}

// Decimal precision helper
export function toDecimal(value: number | string): number {
  return Math.round(Number(value) * 100) / 100;
}

export function fromDecimal(value: number): number {
  return Math.round(value * 100) / 100;
}

// JSON helpers
export function safeJsonParse<T>(json: string | null | undefined, fallback: T): T {
  if (!json) return fallback;
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

export function safeJsonStringify(value: any): string {
  try {
    return JSON.stringify(value);
  } catch {
    return "{}";
  }
}