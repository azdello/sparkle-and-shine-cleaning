import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

const siteUrl = "https://sparkleandshinecleaning.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Sparkle & Shine Cleaning | Luxury Commercial & NDIS Cleaning Melbourne",
    template: "%s | Sparkle & Shine Cleaning",
  },
  description:
    "Luxury commercial, office, retail, and NDIS cleaning services across Melbourne. Quality-checked teams, no lock-in contracts, and 24/7 availability.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Sparkle & Shine Cleaning",
    description:
      "Luxury commercial & NDIS cleaning services across Melbourne. Quality-checked teams, no lock-in contracts, and 24/7 availability.",
    siteName: "Sparkle & Shine Cleaning",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-black text-white antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}