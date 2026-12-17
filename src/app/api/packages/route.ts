import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const { searchParams } = new URL(request.url);
    const sessionType = searchParams.get("sessionType");
    const photographerId = searchParams.get("photographerId");
    const activeOnly = searchParams.get("active") !== "false";

    const where: any = {};

    if (sessionType) {
      where.sessionType = sessionType;
    }

    if (photographerId) {
      where.photographerId = photographerId;
    }

    if (activeOnly) {
      where.isActive = true;
    }

    const packages = await prisma.package.findMany({
      where,
      include: {
        photographer: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
          },
        },
        addOns: {
          where: activeOnly ? { isActive: true } : {},
          orderBy: { sortOrder: "asc" },
        },
      },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }, { basePrice: "asc" }],
    });

    return NextResponse.json({ packages });
  } catch (error) {
    console.error("GET /api/packages error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}