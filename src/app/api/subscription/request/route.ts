import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { message, phone, shopName } = await req.json();
    const user = session.user as { shopId?: string; email?: string; name?: string };

    if (!user.shopId) {
      return NextResponse.json({ error: "No shop linked to session" }, { status: 400 });
    }

    const request = await prisma.planRequest.create({
      data: {
        shopId: user.shopId,
        shopName: typeof shopName === "string" && shopName.trim() ? shopName.trim() : (user.name || "Shop Inquiry"),
        email: user.email || "",
        phone: typeof phone === "string" ? phone.trim() : "",
        message: typeof message === "string" ? message.trim() : "",
        status: "PENDING",
      },
    });

    return NextResponse.json(request);
  } catch (error) {
    console.error("Subscription request error:", error);
    return NextResponse.json({ error: "Failed to submit request" }, { status: 500 });
  }
}
