import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import crypto from "crypto";
import { authOptions } from "@/lib/auth";
import { getRazorpay } from "@/lib/razorpay";

const PLAN_PRICES_INR: Record<string, number> = {
  MONTHLY: 999,
  YEARLY: 4999,
};

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = session.user as { shopId?: string; role?: string };
    const body = await req.json();
    const planId = typeof body?.planId === "string" ? body.planId.toUpperCase() : "";
    const serverAmount = PLAN_PRICES_INR[planId];

    if (!serverAmount) {
      return NextResponse.json({ error: "Invalid subscription plan" }, { status: 400 });
    }

    const shopId =
      user.role === "ADMIN" && typeof body?.shopId === "string" && body.shopId
        ? body.shopId
        : user.shopId;

    if (!shopId) {
      return NextResponse.json({ error: "No shop linked to account" }, { status: 400 });
    }

    const options = {
      amount: serverAmount * 100, // always derived server-side in paise
      currency: "INR",
      receipt: `receipt_${crypto.randomUUID().substring(0, 8)}`,
      notes: {
        shopId,
        planId,
      },
    };

    const order = await getRazorpay().orders.create(options);
    return NextResponse.json(order);
  } catch (error: unknown) {
    console.error("Razorpay Order Error:", error);
    return NextResponse.json(
      { error: "Unable to initialize Razorpay order" },
      { status: 500 }
    );
  }
}
