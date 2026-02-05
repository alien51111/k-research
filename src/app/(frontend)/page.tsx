import { getPayload } from "payload";
import config from "../../../payload.config";

// Import Swiper styles (needed for hero slider)
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Critical above-the-fold imports
import HeroSlider from "@/components/HeroSlider";
import LatestReports from "@/components/LatestReports";
import LatestResearch from "@/components/LatestResearch";
import CoreServicesSection from "@/components/sections/home/CoreServicesSection";
import StatsSection from "@/components/sections/home/StatsSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import NewsletterSection from "@/components/sections/home/NewsletterSection";
import ClientLogosSection from "@/components/sections/home/ClientLogosSection";
import CTASection from "@/components/sections/home/CTASection";

import type { ResearchArticle, ReportArticle } from "@/types";

/**
 * 🚀 PERFORMANCE OPTIMIZED Homepage - Server Component
 *
 * Key optimizations:
 * 1. Server-side data fetching using Payload Local API (no HTTP round-trip)
 * 2. Parallel data fetching with Promise.all() for fastest possible load
 * 3. Data passed as props to client components (no waterfall)
 * 4. Immediate content rendering (no loading spinners on initial load)
 *
 * Performance benefits:
 * - Faster Time to First Byte (TTFB) - content in first response
 * - No client-side API waterfall - all data ready at once
 * - Better Core Web Vitals scores (LCP, FCP)
 * - Reduced JavaScript execution on client
 */

export default async function Home() {
  // Fetch all data in parallel on the server
  const payload = await getPayload({ config });

  // Parallel fetch for best performance
  const [researchResult, reportsResult, testimonialsResult, testimonialsSectionResult] =
    await Promise.all([
      // Latest Research (3 items from research category)
      payload
        .find({
          collection: "publications",
          where: {
            status: { equals: "published" },
            "category.slug": { equals: "research" },
          },
          sort: "-publishedAt",
          limit: 3,
          depth: 2,
        })
        .catch((err) => {
          console.error("Error fetching research:", err);
          return { docs: [] };
        }),

      // Latest Reports (3 items from report category)
      payload
        .find({
          collection: "publications",
          where: {
            status: { equals: "published" },
            "category.slug": { equals: "report" },
          },
          sort: "-publishedAt",
          limit: 3,
          depth: 2,
        })
        .catch((err) => {
          console.error("Error fetching reports:", err);
          return { docs: [] };
        }),

      // Testimonials
      payload
        .find({
          collection: "testimonials",
          where: { isActive: { equals: true } },
          sort: "order",
          limit: 10,
          depth: 1,
        })
        .catch((err) => {
          console.error("Error fetching testimonials:", err);
          return { docs: [] };
        }),

      // Testimonials Section
      payload
        .find({
          collection: "testimonials-section",
          where: { isActive: { equals: true } },
          limit: 1,
        })
        .catch((err) => {
          console.error("Error fetching testimonials section:", err);
          return { docs: [] };
        }),
    ]);

  // Transform data to expected types
  const latestResearch = researchResult.docs as unknown as ResearchArticle[];
  const latestReports = reportsResult.docs as unknown as ReportArticle[];
  const testimonials = testimonialsResult.docs.map((doc) => ({
    id: doc.id,
    quote: doc.quote || "",
    authorName: doc.authorName || "",
    authorPosition: doc.authorPosition || "",
    authorImage: doc.authorImage
      ? {
        url:
          typeof doc.authorImage === "object"
            ? (doc.authorImage as { url?: string }).url || ""
            : "",
        alt:
          typeof doc.authorImage === "object"
            ? (doc.authorImage as { alt?: string }).alt || ""
            : "",
      }
      : undefined,
  }));
  const testimonialsSectionData = testimonialsSectionResult.docs[0]
    ? {
      id: testimonialsSectionResult.docs[0].id,
      subtitle: testimonialsSectionResult.docs[0].subtitle || "Client Success",
      title: testimonialsSectionResult.docs[0].title || "What Our Clients Say",
      description: testimonialsSectionResult.docs[0].description || "",
      backgroundColor: testimonialsSectionResult.docs[0].backgroundColor ?? undefined,
    }
    : null;

  return (
    <>
      {/* 🎯 CRITICAL: Above-the-fold content - Server Component */}
      <HeroSlider />

      {/* 🎯 CRITICAL: Core services (high user engagement) */}
      <CoreServicesSection />

      {/* 🎯 CRITICAL: Stats (builds trust) */}
      <StatsSection />

      {/* 🎯 HIGH PRIORITY: Latest content with pre-fetched data */}
      <LatestResearch initialData={latestResearch} />
      <LatestReports initialData={latestReports} />

      {/* 📊 MEDIUM PRIORITY: Social proof with pre-fetched data */}
      <TestimonialsSection
        initialTestimonials={testimonials}
        initialSectionData={testimonialsSectionData}
      />

      {/* 📧 MEDIUM PRIORITY: Lead generation */}
      <NewsletterSection />

      {/* 🏢 LOW PRIORITY: Branding */}
      <ClientLogosSection />

      {/* 🎯 LOW PRIORITY: Final CTA */}
      <CTASection />
    </>
  );
}
