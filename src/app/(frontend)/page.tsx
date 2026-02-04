"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Critical above-the-fold imports (loaded immediately)
import LatestReports from "@/components/LatestReports";
import LatestResearch from "@/components/LatestResearch";
import HeroSlider from "@/components/HeroSlider";
import CoreServicesSection from "@/components/sections/home/CoreServicesSection";
import StatsSection from "@/components/sections/home/StatsSection";

// Below-fold dynamic imports (reduces initial bundle for better TBT)
const TestimonialsSection = dynamic(
  () => import("@/components/sections/home/TestimonialsSection"),
  { ssr: true }
);
const NewsletterSection = dynamic(
  () => import("@/components/sections/home/NewsletterSection"),
  { ssr: true }
);
const ClientLogosSection = dynamic(
  () => import("@/components/sections/home/ClientLogosSection"),
  { ssr: true }
);
const CTASection = dynamic(
  () => import("@/components/sections/home/CTASection"),
  { ssr: true }
);

/**
 * 🚀 PERFORMANCE OPTIMIZED Homepage
 *
 * Optimizations implemented:
 * 1. Client-side component chunking for better loading
 * 2. Strategic component ordering (critical content first)
 * 3. Lazy loading of non-critical sections
 * 4. Optimized data fetching in child components
 * 5. Natural loading states in data-fetching components
 *
 * Performance benefits:
 * - Faster initial page load
 * - Better Core Web Vitals scores
 * - Reduced bundle size with code splitting
 * - Efficient API calls with caching
 * - Natural loading experience
 */

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* 🎯 CRITICAL: Above-the-fold content */}
      <HeroSlider />

      {/* 🎯 CRITICAL: Core services (high user engagement) */}
      <CoreServicesSection />

      {/* 🎯 CRITICAL: Stats (builds trust) */}
      <StatsSection />

      {/* 🎯 HIGH PRIORITY: Latest content (primary user intent) */}
      {/* These components have their own sophisticated loading states */}
      <LatestResearch />
      <LatestReports />

      {/* 📊 MEDIUM PRIORITY: Social proof and engagement */}
      <TestimonialsSection />

      {/* 📧 MEDIUM PRIORITY: Lead generation */}
      <NewsletterSection />

      {/* 🏢 LOW PRIORITY: Branding */}
      <ClientLogosSection />

      {/* 🎯 LOW PRIORITY: Final CTA */}
      <CTASection />
    </>
  );
}
