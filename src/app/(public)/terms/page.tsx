import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PARENT_ORG, buildBillzerMetadata } from "@/lib/seo";

export const metadata: Metadata = buildBillzerMetadata({
  title: "Terms of Service — VNT Billzer",
  description:
    "Terms of Service for VNT Billzer cloud POS and GST billing SaaS provided by Verve Nova Technologies, Noida, India.",
  path: "/terms",
});

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest">
            {PARENT_ORG.name} ({PARENT_ORG.msmeId}) · {PARENT_ORG.location}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-slate-300">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Service Scope</h2>
            <p>
              VNT Billzer provides browser-based POS billing, GST invoice generation, inventory tracking, and staff management tools on a subscription basis with a 5-day initial free trial.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Merchant Responsibility</h2>
            <p>
              Store owners are responsible for the accuracy of HSN codes, GSTIN registrations, applicable GST tax rates, and access permissions granted to cashier/staff accounts under their store.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Subscriptions &amp; Billing</h2>
            <p>
              Paid plans (Monthly Pro ₹999/month, Yearly Elite ₹4,999/year, and Custom Enterprise plans) unlock active store access for the respective billing cycle.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Support</h2>
            <p>
              Questions or billing assistance: email{" "}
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
