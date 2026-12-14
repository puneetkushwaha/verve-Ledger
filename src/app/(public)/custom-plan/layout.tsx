import type { Metadata } from "next";
import { buildBillzerMetadata } from "@/lib/seo";

export const metadata: Metadata = buildBillzerMetadata({
  title: "Enterprise POS & Multi-Branch Deployment — VNT Billzer",
  description:
    "Request a custom multi-store deployment of VNT Billzer (Verve Ledger) for retail chains, pharmacies, and wholesalers across Noida and India.",
  path: "/custom-plan",
});

export default function CustomPlanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
