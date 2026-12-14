import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const planType =
      typeof body?.planType === "string" && body.planType.trim()
        ? body.planType.trim()
        : "ENTERPRISE_CUSTOM";
    const messageText =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!messageText) {
      return NextResponse.json(
        { error: "Requirement details are required" },
        { status: 400 }
      );
    }

    if (session?.user) {
      const user = session.user as {
        shopId?: string;
        shopName?: string;
        name?: string;
        email?: string;
        phone?: string;
      };

      const request = await prisma.planRequest.create({
        data: {
          shopId: user.shopId ?? null,
          shopName:
            (typeof body?.shopName === "string" && body.shopName.trim()) ||
            user.shopName ||
            user.name ||
            "Unnamed Shop",
          email:
            (typeof body?.email === "string" && body.email.trim()) ||
            user.email ||
            "",
          phone:
            (typeof body?.phone === "string" && body.phone.trim()) ||
            user.phone ||
            "Not Provided",
          message: `${planType}: ${messageText}`,
          status: "PENDING",
        },
      });

      return NextResponse.json(request, { status: 201 });
    }

    // Public enterprise lead submission from /custom-plan
    const shopName =
      typeof body?.shopName === "string" ? body.shopName.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";

    if (!shopName || !email || !phone || !email.includes("@")) {
      return NextResponse.json(
        { error: "Business name, valid email, phone, and brief are required" },
        { status: 400 }
      );
    }

    const request = await prisma.planRequest.create({
      data: {
        shopId: null,
        shopName,
        email,
        phone,
        message: `${planType}: ${messageText}`,
        status: "PENDING",
      },
    });

    return NextResponse.json(
      { success: true, id: request.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Plan request failed:", error);
    return NextResponse.json(
      { error: "Failed to submit request" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as { role?: string }).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const requests = await prisma.planRequest.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(requests);
  } catch (error) {
    console.error("Failed to fetch requests:", error);
    return NextResponse.json(
      { error: "Failed to fetch requests" },
      { status: 500 }
    );
  }
}
