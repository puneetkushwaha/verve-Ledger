"use client";

import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { PARENT_ORG } from "@/lib/seo";

export function PublicFooter() {
  return (
    <footer className="relative bg-[#02010a] pt-16 md:pt-20 pb-10 overflow-hidden border-t border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#00CF64]/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30rem] h-[10rem] bg-[#00CF64] blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 md:bottom-2 left-0 w-full overflow-hidden pointer-events-none select-none">
        <div className="flex whitespace-nowrap animate-marquee opacity-70">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="text-[12vw] md:text-[14vw] font-black text-white/[0.05] tracking-tighter font-outfit leading-none px-4"
            >
              VERVE NOVA TECHNOLOGIES •{" "}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 md:gap-16 mb-12 md:mb-16">
          <div className="col-span-2 lg:col-span-1 space-y-6 md:space-y-8 text-center lg:text-left">
            <BrandLogo
              showSubtext={false}
              dark={false}
              className="justify-center lg:justify-start"
            />
            <p className="text-white/40 text-sm md:text-base font-medium leading-relaxed max-w-xs mx-auto lg:mx-0">
              Cloud POS, Indian GST billing, and real-time multi-store inventory software engineered in {PARENT_ORG.location}.
            </p>
          </div>

          {[
            {
              title: "Platform",
              links: [
                { label: "Point of Sale", href: "/#features" },
                { label: "Inventory Sync", href: "/#features" },
                { label: "Analytics", href: "/#analytics" },
                { label: "Pricing Plans", href: "/#pricing" },
              ],
            },
            {
              title: "Onboarding",
              links: [
                { label: "Start 5-Day Trial", href: "/signup" },
                { label: "Merchant Login", href: "/login" },
                { label: "Enterprise Plan", href: "/custom-plan" },
                { label: "FAQ", href: "/#faq" },
              ],
            },
            {
              title: "Verve Nova",
              links: [
                { label: "Parent Studio", href: PARENT_ORG.parentUrl, external: true },
                { label: "Verve Nova CX", href: PARENT_ORG.cxUrl, external: true },
                { label: "LinkedIn", href: PARENT_ORG.linkedinUrl, external: true },
                { label: "Outsource Accelerator", href: PARENT_ORG.outsourceAcceleratorUrl, external: true },
              ],
            },
            {
              title: "Support & Legal",
              links: [
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "support@vervenovatech.com", href: `mailto:${PARENT_ORG.supportEmail}`, external: true },
                { label: "+91 73806 63685", href: `tel:${PARENT_ORG.phone}`, external: true },
              ],
            },
          ].map((col, i) => (
            <div key={i} className="text-center sm:text-left">
              <h5 className="font-black text-[11px] text-white uppercase tracking-[0.3em] mb-6 md:mb-8">
                {col.title}
              </h5>
              <ul className="space-y-4 md:space-y-5 text-[13px] md:text-[14px] text-white/50 font-bold tracking-wide">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#00CF64] transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="hover:text-white transition-colors">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-center">
          <p className="text-white/30 text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} VNT Billzer | Engineered by{" "}
            <a
              href={PARENT_ORG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-[#00CF64] transition-colors ml-1"
            >
              VERVE NOVA TECHNOLOGIES
            </a>{" "}
            ({PARENT_ORG.msmeId})
          </p>
          <div className="flex gap-8 text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em]">
            <Link href="/privacy" className="text-white/30 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-white/30 hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
