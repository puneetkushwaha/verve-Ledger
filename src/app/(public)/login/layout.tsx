import type { Metadata } from "next";
import { buildBillzerMetadata } from "@/lib/seo";

export const metadata: Metadata = buildBillzerMetadata({
  title: "Merchant Sign In — VNT Billzer",
  description:
    "Sign in to your VNT Billzer cloud POS, GST billing, and store inventory dashboard.",
  path: "/login",
});

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
