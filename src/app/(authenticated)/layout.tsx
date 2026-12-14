import type { Metadata } from "next";
import AuthenticatedShell from "@/components/layout/AuthenticatedShell";

export const metadata: Metadata = {
  title: "Dashboard — VNT Billzer",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthenticatedShell>{children}</AuthenticatedShell>;
}
