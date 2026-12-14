import type { Metadata } from "next";

export const SITE_URL = "https://ledger.vervenovatech.com";
export const ALIAS_URL = "https://bilzer.vervenovatech.com";

export const PARENT_ORG = {
  name: "Verve Nova Technologies",
  shortName: "VNT",
  founder: "Puneet Kushwaha",
  msmeId: "UDYAM-UP-10-0047070",
  location: "Noida, Uttar Pradesh, India",
  email: "contact@vervenovatech.com",
  salesEmail: "sales@vervenovatech.com",
  supportEmail: "support@vervenovatech.com",
  phone: "+91-7380663685",
  parentUrl: "https://vervenovatech.com",
  cxUrl: "https://cx.vervenovatech.com",
  linkedinUrl: "https://www.linkedin.com/company/verve-nova/",
  outsourceAcceleratorUrl:
    "https://www.outsourceaccelerator.com/company/verve-nova-cx-verve-nova-technologies/",
};

export function billzerOgUrl(
  title = "VNT Billzer — Cloud POS, GST Billing & Multi-Store Inventory OS",
  subtitle = "Fast barcode billing, WhatsApp invoices & real-time stock control by Verve Nova Technologies"
) {
  return `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle)}`;
}

export const BILLZER_KEYWORDS = [
  "VNT Billzer",
  "Billzer",
  "Billzer POS",
  "Verve Ledger",
  "VNT Ledger",
  "Verve Billzer",
  "Bilzer POS",
  "Billzer billing software",
  "GST billing software India",
  "Cloud POS software India",
  "Retail billing software Noida Delhi NCR",
  "Multi-store inventory management SaaS India",
  "Barcode POS billing software",
  "WhatsApp invoice billing software",
  "Pharmacy and retail billing software India",
  "Verve Nova Technologies SaaS",
  "Verve Nova Billzer",
  "ledger.vervenovatech.com",
  "bilzer.vervenovatech.com",
];

export interface BillzerFaqItem {
  question: string;
  answer: string;
}

export const BILLZER_FAQS: BillzerFaqItem[] = [
  {
    question: "What is VNT Billzer (Verve Ledger)?",
    answer:
      "VNT Billzer is a cloud POS, GST invoicing, barcode billing, and multi-branch inventory management SaaS engineered by Verve Nova Technologies in Noida, India. It helps retail stores, wholesalers, pharmacies, and growing shop chains manage billing, stock, staff roles, and analytics from one browser dashboard.",
  },
  {
    question: "Does VNT Billzer support Indian GST invoices and WhatsApp sharing?",
    answer:
      "Yes. Billzer generates GST-ready invoices with HSN codes, configurable GST rates, store GSTIN, UPI payment details, custom invoice prefixes, and instant shareable invoice links you can send to customers over WhatsApp.",
  },
  {
    question: "How much does VNT Billzer cost and is there a free trial?",
    answer:
      "New stores start with a 5-day free trial upon signup. Paid plans are priced transparently at ₹999/month (Monthly Pro for single-store teams) and ₹4,999/year (Yearly Elite for up to 5 stores and unlimited staff), plus custom enterprise deployments for large retail chains.",
  },
  {
    question: "Can I manage multiple branches, staff roles, and barcode scanners?",
    answer:
      "Yes. Shop owners can add Cashier/Staff accounts with role-scoped permissions, scan barcodes using camera or USB barcode readers, track low-stock alerts across products, and monitor real-time sales analytics across stores.",
  },
  {
    question: "Who built and supports VNT Billzer?",
    answer:
      "VNT Billzer is built and maintained by Verve Nova Technologies (UDYAM-UP-10-0047070), founded by Puneet Kushwaha in Noida, Uttar Pradesh, India, with dedicated support desks at support@vervenovatech.com and +91 7380663685.",
  },
];

export function buildBillzerMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  ogImage = billzerOgUrl(),
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: Array.from(new Set([...BILLZER_KEYWORDS, ...keywords])),
    authors: [{ name: "Puneet Kushwaha — Verve Nova Technologies" }],
    creator: "Verve Nova Technologies (VNT)",
    publisher: "Verve Nova Technologies",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/w-logo.png", sizes: "1024x1024", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: "/icon-192x192.png",
    },
    alternates: {
      canonical,
      types: {
        "text/plain": [
          {
            url: `${SITE_URL}/llms.txt`,
            title: "VNT Billzer AI & LLM Context",
          },
        ],
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "VNT Billzer — Verve Nova Technologies",
      title,
      description,
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}
