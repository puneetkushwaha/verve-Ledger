import type { Metadata } from "next";
import { buildBillzerMetadata } from "@/lib/seo";

export const metadata: Metadata = buildBillzerMetadata({
  title: "Start 5-Day Free Trial — VNT Billzer POS & GST Billing",
  description:
    "Create your retail store account on VNT Billzer and activate a 5-day free trial with instant GST invoicing, barcode POS, and inventory tracking.",
  path: "/signup",
});

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
