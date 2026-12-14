import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/db";

const EXPECTED_PLAN_AMOUNT_PAISE: Record<string, number> = {
  MONTHLY: 999 * 100,
  YEARLY: 4999 * 100,
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!signature || !secret) {
      return NextResponse.json(
        { error: "Missing signature or secret" },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "utf8");
    const expBuf = Buffer.from(expectedSignature, "utf8");
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(body);

    if (event.event === "order.paid" || event.event === "payment.captured") {
      const entity =
        event.payload?.payment?.entity || event.payload?.order?.entity || {};
      const { notes, amount, currency } = entity;
      const { shopId, planId } = notes || {};
      const expectedPaise = EXPECTED_PLAN_AMOUNT_PAISE[String(planId || "").toUpperCase()];

      if (
        shopId &&
        expectedPaise &&
        currency === "INR" &&
        typeof amount === "number" &&
        amount >= expectedPaise
      ) {
        const expiryDate = new Date();
        if (planId === "MONTHLY") {
          expiryDate.setMonth(expiryDate.getMonth() + 1);
        } else if (planId === "YEARLY") {
          expiryDate.setFullYear(expiryDate.getFullYear() + 1);
        }

        await prisma.shop.update({
          where: { id: shopId },
          data: {
            plan: planId,
            planExpiry: expiryDate,
          },
        });
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (error: unknown) {
    console.error("Webhook Error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
