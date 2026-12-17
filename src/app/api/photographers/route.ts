import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    const { searchParams } = new URL(request.url);
    const packageId = searchParams.get("packageId");
    const sessionType = searchParams.get("sessionType");
    const activeOnly = searchParams.get("active") !== "false";

    let photographerIds: string[] = [];

    if (packageId) {
      // Get photographers who have this package
      const pkg = await prisma.package.findUnique({
        where: { id: packageId },
        select: { photographerId: true },
      });
      if (pkg) photographerIds.push(pkg.photographerId);
    } else if (sessionType) {
      // Get photographers who have packages of this session type
      const packages = await prisma.package.findMany({
        where: { 
          sessionType: sessionType as any,
          isActive: true,
        },
        select: { photographerId: true },
        distinct: ["photographerId"],
      });
      photographerIds = packages.map(p => p.photographerId);
    }

    const where: any = {};

    if (photographerIds.length > 0) {
      where.id = { in: photographerIds };
    }

    if (activeOnly) {
      where.isActive = true;
      where.user = { isActive: true }; // This would need user relation
    }

    const photographers = await prisma.photographer.findMany({
      where,
      include: {
        user: {
          select: { 
            id: true, 
            name: true, 
            email: true, 
            avatar: true,
            phone: true,
          },
        },
        packages: {
          where: activeOnly ? { isActive: true } : {},
          include: {
            addOns: {
              where: activeOnly ? { isActive: true } : {},
            },
          },
        },
        availability: {
          where: { isRecurring: true, isBlocked: false },
        },
      },
      orderBy: { user: { name: "asc" } },
    });

    return NextResponse.json({ photographers });
  } catch (error) {
    console.error("GET /api/photographers error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}