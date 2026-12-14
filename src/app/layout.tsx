import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";
import {
  ALIAS_URL,
  PARENT_ORG,
  SITE_URL,
  buildBillzerMetadata,
} from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...buildBillzerMetadata({
    title: "VNT Billzer (Verve Ledger) — Cloud POS, GST Billing & Inventory OS",
    description:
      "Fast cloud POS, Indian GST invoicing, barcode scanning, WhatsApp invoice sharing, and multi-store inventory management SaaS engineered by Verve Nova Technologies in Noida, India.",
    path: "/",
  }),
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#02010a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: PARENT_ORG.name,
        alternateName: ["VNT", "Verve Nova Tech", "VNT Billzer"],
        url: PARENT_ORG.parentUrl,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/w-logo.png`,
        },
        founder: {
          "@type": "Person",
          name: PARENT_ORG.founder,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        identifier: PARENT_ORG.msmeId,
        sameAs: [
          SITE_URL,
          ALIAS_URL,
          PARENT_ORG.parentUrl,
          PARENT_ORG.cxUrl,
          PARENT_ORG.linkedinUrl,
          PARENT_ORG.outsourceAcceleratorUrl,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support and SaaS sales",
          email: PARENT_ORG.supportEmail,
          telephone: PARENT_ORG.phone,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "VNT Billzer (Verve Ledger)",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "VNT Billzer",
        alternateName: ["Verve Ledger", "Billzer POS", "VNT Ledger"],
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web Browser",
        url: SITE_URL,
        description:
          "Cloud POS, Indian GST tax invoicing, barcode scanning, WhatsApp shareable invoices, multi-branch inventory sync, and retail analytics SaaS built by Verve Nova Technologies.",
        creator: { "@id": `${SITE_URL}/#organization` },
        featureList: [
          "Cloud Point of Sale (POS) & Barcode Scanning",
          "Indian GST & HSN Code Compliant Invoicing",
          "WhatsApp Shareable Customer Invoice Links",
          "Real-Time Multi-Store Inventory Tracking",
          "Role-Based Owner & Cashier Staff Access",
          "Sales & Revenue Analytics Dashboard",
        ],
        offers: [
          {
            "@type": "Offer",
            name: "5-Day Free Trial",
            price: "0",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/signup`,
          },
          {
            "@type": "Offer",
            name: "Monthly Pro",
            price: "999",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "999",
              priceCurrency: "INR",
              billingDuration: 1,
              unitCode: "MON",
            },
            url: `${SITE_URL}/#pricing`,
          },
          {
            "@type": "Offer",
            name: "Yearly Elite",
            price: "4999",
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "4999",
              priceCurrency: "INR",
              billingDuration: 1,
              unitCode: "ANN",
            },
            url: `${SITE_URL}/#pricing`,
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#02010a] text-white overflow-x-hidden m-0 p-0 font-inter">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>
          {children}
          <Toaster position="top-right" richColors theme="dark" />
        </Providers>
      </body>
    </html>
  );
}
