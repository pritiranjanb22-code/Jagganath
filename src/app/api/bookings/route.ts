import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validations";
import { sendBookingConfirmation } from "@/lib/email";
import { createPaymentIntent } from "@/lib/stripe";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const photographerId = searchParams.get("photographerId");

    const where: any = {};

    // Role-based filtering
    if (session.user.role === "CLIENT") {
      where.clientId = session.user.id;
    } else if (session.user.role === "PHOTOGRAPHER") {
      where.photographerId = session.user.id;
    } else if (photographerId) {
      where.photographerId = photographerId;
    }

    if (status) where.status = status;

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          package: true,
          client: { select: { id: true, name: true, email: true, avatar: true } },
          photographer: { select: { id: true, name: true, avatar: true } },
          addOns: { include: { addOn: true } },
          payments: true,
        },
        orderBy: { eventDate: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.booking.count({ where }),
    ]);

    return NextResponse.json({
      data: bookings,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validated = bookingSchema.parse(body);

    // Verify package exists and get photographer
    const pkg = await prisma.package.findUnique({
      where: { id: validated.packageId },
      include: { photographer: true },
    });

    if (!pkg || !pkg.isActive) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }

    // Determine photographer
    const photographerId = validated.photographerId || pkg.photographerId;

    // Check availability
    const eventDate = new Date(validated.eventDate);
    const existingBooking = await prisma.booking.findFirst({
      where: {
        photographerId,
        eventDate: {
          gte: new Date(eventDate.setHours(0, 0, 0, 0)),
          lt: new Date(eventDate.setHours(23, 59, 59, 999)),
        },
        status: { in: ["PENDING", "CONFIRMED", "DEPOSIT_PAID", "FULLY_PAID"] },
      },
    });

    if (existingBooking) {
      return NextResponse.json({ error: "Photographer not available at this time" }, { status: 409 });
    }

    // Calculate pricing
    const basePrice = Number(pkg.basePrice);
    let addOnsTotal = 0;
    const addOnsData = [];

    if (validated.addOnIds?.length) {
      const addOns = await prisma.packageAddOn.findMany({
        where: { id: { in: validated.addOnIds } },
      });
      
      for (const addOn of addOns) {
        addOnsTotal += Number(addOn.price);
        addOnsData.push({
          addOnId: addOn.id,
          price: addOn.price,
        });
      }
    }

    const totalAmount = basePrice + addOnsTotal;
    const depositAmount = pkg.depositType === "PERCENTAGE"
      ? totalAmount * (Number(pkg.depositValue) / 100)
      : Number(pkg.depositValue);
    const balanceDue = totalAmount - depositAmount;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        clientId: session.user.id,
        photographerId,
        packageId: validated.packageId,
        sessionType: validated.sessionType,
        eventDate: new Date(validated.eventDate),
        startTime: validated.startTime,
        endTime: validated.endTime,
        timezone: validated.timezone,
        location: validated.location,
        venueName: validated.venueName,
        venueAddress: validated.venueAddress,
        guestCount: validated.guestCount,
        specialRequests: validated.specialRequests,
        questionnaire: validated.questionnaire as any,
        totalAmount,
        depositAmount,
        balanceDue,
        status: "PENDING",
        paymentStatus: "PENDING",
        addOns: {
          create: addOnsData,
        },
      },
      include: {
        package: true,
        client: true,
        photographer: true,
        addOns: { include: { addOn: true } },
      },
    });

    // Create Stripe PaymentIntent for deposit
    const customer = await getOrCreateStripeCustomer(session.user.id);
    const paymentIntent = await createPaymentIntent({
      amount: Math.round(depositAmount * 100), // Convert to cents
      customerId: customer.id,
      bookingId: booking.id,
      description: `Deposit for ${pkg.name} - ${booking.bookingNumber}`,
      metadata: {
        bookingId: booking.id,
        type: "DEPOSIT",
      },
    });

    // Update booking with payment intent ID
    await prisma.booking.update({
      where: { id: booking.id },
      data: { stripePaymentIntentId: paymentIntent.id },
    });

    // Send confirmation email
    await sendBookingConfirmation(booking, session.user);

    return NextResponse.json({
      booking,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("POST /api/bookings error:", error);
    
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json({ error: "Validation failed", details: error }, { status: 400 });
    }
    
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Helper function - in reality, import from lib/stripe
async function getOrCreateStripeCustomer(userId: string) {
  const { getOrCreateStripeCustomer: getCustomer } = await import("@/lib/stripe");
  return getCustomer(userId);
}