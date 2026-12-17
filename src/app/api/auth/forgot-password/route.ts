import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createMagicLink } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Always return success to prevent email enumeration
    const result = await createMagicLink(email);

    if (result.token) {
      // In development, we can log the token
      console.log(`Password reset token for ${email}: ${result.token}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Forgot password error:", error);
    // Always return success to prevent email enumeration
    return NextResponse.json({ success: true });
  }
}