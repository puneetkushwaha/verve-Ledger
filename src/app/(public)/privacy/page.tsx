import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PARENT_ORG, buildBillzerMetadata } from "@/lib/seo";

export const metadata: Metadata = buildBillzerMetadata({
  title: "Privacy Policy — VNT Billzer",
  description:
    "Privacy Policy for VNT Billzer cloud POS and GST billing software operated by Verve Nova Technologies, Noida, India.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#02010a] text-white pt-28 pb-24 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-[#00CF64] transition-colors font-bold uppercase tracking-widest text-[11px]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to VNT Billzer
        </Link>

        <div className="space-y-3">
          <h1 className="text-4xl font-black font-outfit uppercase tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest">
            Operated by {PARENT_ORG.name} ({PARENT_ORG.msmeId}) · {PARENT_ORG.location}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Data We Collect</h2>
            <p>
              When you register a store on VNT Billzer, we store business profile information (store name, owner name, email, phone number, GSTIN, invoice settings), product catalog data, and transaction invoices created by your authorized store users.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. How Data Is Used</h2>
            <p>
              Store data is used strictly to operate POS billing, inventory deduction, GST invoice generation, analytics dashboards, and Razorpay subscription billing. We do not sell merchant or customer data to third parties.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Security &amp; Access Control</h2>
            <p>
              Passwords are stored using salted bcrypt hashes, sessions use HTTP-only NextAuth cookies, and API access is scoped strictly to each authenticated tenant shop.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Contact</h2>
            <p>
              For privacy or data deletion requests, contact{" "}
              <a href={`mailto:${PARENT_ORG.supportEmail}`} className="text-[#00CF64] underline">
                {PARENT_ORG.supportEmail}
              </a>{" "}
              or call {PARENT_ORG.phone}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
