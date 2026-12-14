import type { Metadata } from "next";
import { BillzerLandingClient } from "@/components/landing/BillzerLandingClient";
import { BILLZER_FAQS, SITE_URL, buildBillzerMetadata } from "@/lib/seo";

export const metadata: Metadata = buildBillzerMetadata({
  title: "VNT Billzer (Verve Ledger) — Cloud POS, GST Billing & Inventory OS",
  description:
    "Fast cloud POS, GST invoicing, barcode scanning, WhatsApp shareable bills, and real-time multi-store inventory management SaaS engineered by Verve Nova Technologies in Noida, India.",
  path: "/",
});

export default function LandingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BILLZER_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
    url: SITE_URL,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BillzerLandingClient faqs={BILLZER_FAQS} />
    </>
  );
}
