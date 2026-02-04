import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import dynamic from "next/dynamic";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Dynamic import PageTransition to reduce initial bundle (not critical for first paint)
const PageTransition = dynamic(
  () => import("@/components/PageTransition"),
  { ssr: false }
);

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const kapitaFontBold = localFont({
  src: "../../fonts/Campaign_Black.otf",
  variable: "--font-kapita-bold",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
});

const kapitaFontMedium = localFont({
  src: "../../fonts/Campaign_Medium.otf",
  variable: "--font-kapita-medium",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
});

export const metadata: Metadata = {
  title: "Kapita Research - Local Market Intelligence",
  description:
    "Accurate, data-driven insights and comprehensive market intelligence for businesses, investors, and policymakers in Iraq.",
};

/**
 * 🏗️ FRONTEND LAYOUT
 *
 * Layout for frontend pages that provides the navigation structure.
 * This layout only provides content inside the body - the HTML structure
 * is handled by the root layout to prevent hydration mismatches.
 */

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bodyClassName = [
    geistSans.variable,
    geistMono.variable,
    kapitaFontBold.variable,
    kapitaFontMedium.variable,
    "antialiased",
    "min-h-screen",
    "flex",
    "flex-col",
  ].join(" ");

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
      </head>
      <body suppressHydrationWarning className={bodyClassName}>
        <Navbar />
        <PageTransition>
          <main className="flex-grow min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
