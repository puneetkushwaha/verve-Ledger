import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title =
    searchParams.get("title") ||
    "VNT Billzer — Cloud POS, GST Billing & Multi-Store Inventory OS";
  const subtitle =
    searchParams.get("subtitle") ||
    "Fast barcode billing, WhatsApp invoices & real-time stock control by Verve Nova Technologies";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#02010a",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(0, 207, 100, 0.24), transparent 44%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.16), transparent 42%)",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: "#00CF64",
              }}
            />
            <span
              style={{
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              VNT BILLZER
            </span>
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#00CF64",
              border: "1px solid rgba(0,207,100,0.35)",
              backgroundColor: "rgba(0,207,100,0.08)",
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            NOIDA, INDIA · GST POS SAAS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {title.slice(0, 96)}
          </div>
          <div
            style={{
              fontSize: 23,
              lineHeight: 1.4,
              color: "#94a3b8",
              maxWidth: 960,
            }}
          >
            {subtitle.slice(0, 140)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
            fontSize: 18,
            color: "#94a3b8",
          }}
        >
          <span>ledger.vervenovatech.com</span>
          <span>Engineered by Verve Nova Technologies</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
