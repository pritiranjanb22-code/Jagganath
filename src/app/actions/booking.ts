"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createPaymentIntent, getOrCreateStripeCustomer } from "@/lib/stripe";
import { sendBookingConfirmation, sendDepositReceived } from "@/lib/email";
import { bookingSchema, rescheduleSchema, cancelBookingSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { z } from "zod";

export async function createBookingAction(data: z.infer<typeof bookingSchema>) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const validated = bookingSchema.parse(data);

  const pkg = await prisma.package.findUnique({
    where: { id: validated.packageId },
    include: { photographer: true },
  });

  if (!pkg || !pkg.isActive) throw new Error("Package not found");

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

  if (existingBooking) throw new Error("Photographer not available at this time");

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
      addOnsData.push({ addOnId: addOn.id, price: addOn.price });
    }
  }

  const totalAmount = basePrice + addOnsTotal;
  const depositAmount = pkg.depositType === "PERCENTAGE"
    ? totalAmount * (Number(pkg.depositValue) / 100)
    : Number(pkg.depositValue);
  const balanceDue = totalAmount - depositAmount;

  // Create booking
  const userId = session.user?.id;
  if (!userId) throw new Error("User not found");
  
  const booking = await prisma.booking.create({
    data: {
      clientId: userId,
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
      addOns: { create: addOnsData },
    },
    include: { package: true, client: true, photographer: true, addOns: { include: { addOn: true } } },
  });

  // Create Stripe PaymentIntent
  const customer = await getOrCreateStripeCustomer(userId);
  const paymentIntent = await createPaymentIntent({
    amount: Math.round(depositAmount * 100),
    customerId: customer.id,
    bookingId: booking.id,
    description: `Deposit for ${pkg.name} - ${booking.bookingNumber}`,
    metadata: { bookingId: booking.id, type: "DEPOSIT" },
  });

  await prisma.booking.update({
    where: { id: booking.id },
    data: { stripePaymentIntentId: paymentIntent.id },
  });

  // Send confirmation
  await sendBookingConfirmation(booking, session.user);

  revalidatePath("/book");
  revalidatePath("/client");

  return { booking, clientSecret: paymentIntent.client_secret };
}

export async function confirmDepositAction(bookingId: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { package: true, client: true },
  });

  if (!booking) throw new Error("Booking not found");
  if (booking.clientId !== session.user.id && session.user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }

  if (booking.depositPaid) throw new Error("Deposit already paid");

  // Verify payment with Stripe
  if (booking.stripePaymentIntentId) {
    const { stripe } = await import("@/lib/stripe");
    const paymentIntent = await stripe.paymentIntents.retrieve(booking.stripePaymentIntentId);
    
    if (paymentIntent.status !== "succeeded") {
      throw new Error("Payment not completed");
    }
  }

  // Update booking
  const updated = await prisma.booking.update({
    where: { id: bookingId },
    data: {
      depositPaid: true,
      depositPaidAt: new Date(),
      status: "DEPOSIT_PAID",
      paymentStatus: "SUCCEEDED",
      amountPaid: { increment: booking.depositAmount },
      balanceDue: { decrement: booking.depositAmount },
    },
  });

  // Send receipt
  await sendDepositReceived(booking, session.user, Number(booking.depositAmount));

  // Create timeline event
  await prisma.timelineEvent.create({
    data: {
      bookingId,
      type: "DEPOSIT_PAID",
      title: "Deposit Received",
      description: `Deposit of $${Number(booking.depositAmount).toFixed(2)} received`,
      status: "COMPLETED",
      completedAt: new Date(),
    },
  });

  revalidatePath(`/client/sessions/${bookingId}`);
  revalidatePath("/admin/bookings");

  return updated;
}

export async function rescheduleBookingAction(bookingId: string, data: z.infer<typeof rescheduleSchema>) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const validated = rescheduleSchema.parse(data);

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { package: true },
  });

  if (!booking) throw new Error("Booking not found");
  if (booking.clientId !== session.user.id && session.user.role !== "ADMIN" && session.user.id !== booking.photographerId) {
    throw new Error("Forbidden");
  }

  // Check new availability
  const newDate = new Date(validated.newEventDate);
  const existingBooking = await prisma.booking.findFirst({
    where: {
      photographerId: booking.photographerId,
      id: { not: bookingId },
      eventDate: {
        gte: new Date(newDate.setHours(0, 0, 0, 0)),
        lt: new Date(newDate.setHours(23, 59, 59, 999)),
      },
      status: { in: ["PENDING", "CONFIRMED", "DEPOSIT_PAID", "FULLY_PAID"] },
    },
  });

  if (existingBooking) throw new Error("Photographer not available at the new time");

  // Update booking
  const updated = await prisma.booking.update({
    where: { id: bookingId },
    data: {
      eventDate: new Date(validated.newEventDate),
      startTime: validated.newStartTime,
      endTime: validated.newEndTime,
      status: "RESCHEDULED",
    },
  });

  // Create timeline event
  await prisma.timelineEvent.create({
    data: {
      bookingId,
      type: "BOOKED",
      title: "Session Rescheduled",
      description: `Rescheduled to ${validated.newEventDate} at ${validated.newStartTime}`,
      status: "COMPLETED",
      completedAt: new Date(),
    },
  });

  // Notify photographer and client
  // TODO: Send notification emails

  revalidatePath(`/client/sessions/${bookingId}`);
  revalidatePath("/admin/bookings");

  return updated;
}

export async function cancelBookingAction(bookingId: string, data: z.infer<typeof cancelBookingSchema>) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const validated = cancelBookingSchema.parse(data);

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { package: true },
  });

  if (!booking) throw new Error("Booking not found");
  if (booking.clientId !== session.user.id && session.user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }

  if (booking.status === "CANCELLED") throw new Error("Already cancelled");

  // Calculate refund based on policy
  const daysUntilEvent = Math.ceil(
    (new Date(booking.eventDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  let refundAmount = 0;
  if (daysUntilEvent > 30) {
    refundAmount = Number(booking.amountPaid);
  } else if (daysUntilEvent > 14) {
    refundAmount = Number(booking.amountPaid) * 0.5;
  }

  // Process refund via Stripe if payment was made
  if (booking.stripePaymentIntentId && refundAmount > 0) {
    const { stripe } = await import("@/lib/stripe");
    await stripe.refunds.create({
      payment_intent: booking.stripePaymentIntentId,
      amount: Math.round(refundAmount * 100),
      reason: "requested_by_customer",
    });
  }

  // Update booking
  const updated = await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: "CANCELLED",
      cancelledAt: new Date(),
      cancellationReason: validated.reason,
      refundAmount,
      paymentStatus: refundAmount > 0 ? "REFUNDED" : "CANCELLED",
    },
  });

  // Create timeline event
  await prisma.timelineEvent.create({
    data: {
      bookingId,
      type: "BOOKED",
      title: "Booking Cancelled",
      description: `Cancelled: ${validated.reason}${refundAmount > 0 ? ` • Refund: $${refundAmount.toFixed(2)}` : ""}`,
      status: "COMPLETED",
      completedAt: new Date(),
    },
  });

  revalidatePath(`/client/sessions/${bookingId}`);
  revalidatePath("/admin/bookings");

  return updated;
}