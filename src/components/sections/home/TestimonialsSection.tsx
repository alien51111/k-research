"use client";

import { useEffect, useState } from "react";
import {
  getTestimonials,
  getTestimonialsSection,
} from "@/services/testimonials";

interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorPosition: string;
  authorImage?: {
    url: string;
    alt: string;
  };
}

interface TestimonialsSectionData {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  backgroundColor?: string;
}

interface TestimonialsSectionProps {
  initialTestimonials?: Testimonial[];
  initialSectionData?: TestimonialsSectionData | null;
}

export default function TestimonialsSection({
  initialTestimonials,
  initialSectionData,
}: TestimonialsSectionProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(
    initialTestimonials || []
  );
  const [sectionData, setSectionData] =
    useState<TestimonialsSectionData | null>(initialSectionData || null);
  const [loading, setLoading] = useState(
    !initialTestimonials && !initialSectionData
  );

  // Default fallback data
  const defaultSectionData = {
    subtitle: "Client Success",
    title: "What Our Clients Say",
    description:
      "Hear from the businesses and organizations that have leveraged our research to drive strategic decisions and growth.",
    backgroundColor: "#f9fafb",
  };

  useEffect(() => {
    // Skip fetch if we have initial data from server
    if (initialTestimonials && initialTestimonials.length > 0) {
      return;
    }

    async function fetchData() {
      try {
        const [testimonialsData, sectionDataRes] = await Promise.all([
          getTestimonials(),
          getTestimonialsSection(),
        ]);

        setTestimonials(testimonialsData || []);
        setSectionData(sectionDataRes);
      } catch (error) {
        console.error("Error fetching testimonials data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [initialTestimonials]);

  // Show loading state
  if (loading) {
    return (
      <section className="py-12 md:py-16 lg:py-20 bg-neutral-background-secondary relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
            <div className="animate-pulse">
              <div className="h-6 bg-neutral-border-secondary rounded mb-4 w-32 mx-auto"></div>
              <div className="h-8 bg-neutral-border-secondary rounded mb-4 w-64 mx-auto"></div>
              <div className="h-4 bg-neutral-border-secondary rounded w-96 mx-auto"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card-background shadow-card p-6 md:p-8 border-t-4 border-neutral-border-secondary animate-pulse rounded-lg"
              >
                <div className="h-24 bg-neutral-border-secondary rounded mb-6"></div>
                <div className="h-4 bg-neutral-border-secondary rounded mb-2"></div>
                <div className="h-4 bg-neutral-border-secondary rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const finalSectionData = sectionData || defaultSectionData;
  const backgroundColor = finalSectionData.backgroundColor || "#f9fafb";

  // If no testimonials data, don't render the section (except loading state)
  if (!testimonials || testimonials.length === 0) {
    return null;
  }
  return (
    <section
      className="py-12 md:py-16 lg:py-20 relative overflow-hidden"
      style={{ backgroundColor }}
    >
      {/* Background dots - responsive sizing and positioning */}
      <div className="absolute top-0 left-0 w-24 sm:w-32 md:w-48 lg:w-64 h-24 sm:h-32 md:h-48 lg:h-64 opacity-20">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="section-dots-1"
              x="0"
              y="0"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.5" fill="var(--color-primary)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#section-dots-1)" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-24 sm:w-32 md:w-48 lg:w-64 h-24 sm:h-32 md:h-48 lg:h-64 opacity-20 hidden sm:block">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="section-dots-2"
              x="0"
              y="0"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.5" fill="var(--color-primary)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#section-dots-2)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <span className="inline-block px-3 py-1 bg-brand-golden-yellow/10 text-brand-golden-yellow text-sm lg:text-2xl font-medium mb-4 rounded-full">
            {finalSectionData.subtitle}
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-typography-heading-primary">
            {finalSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-typography-body-secondary">
            {finalSectionData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card-background shadow-card p-6 md:p-8 border-t-4 border-brand-golden-yellow transition-transform duration-300 hover:-translate-y-1 hover:shadow-card-hover flex flex-col h-full relative overflow-hidden card-with-dots rounded-lg"
            >
              {/* Card dot pattern background - responsive sizing with softer dots */}
              <div className="absolute top-0 right-0 w-32 sm:w-40 md:w-48 h-32 sm:h-40 md:h-48 -mt-2 -mr-2 sm:-mt-4 sm:-mr-4 opacity-5 transition-opacity duration-300 dot-container">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  className="dot-pattern"
                >
                  <defs>
                    <pattern
                      id={`card-dots-${testimonial.id}`}
                      x="0"
                      y="0"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="2" cy="2" r="0.8" className="dot-circle" />
                    </pattern>
                  </defs>
                  <rect
                    width="100%"
                    height="100%"
                    fill={`url(#card-dots-${testimonial.id})`}
                  />
                </svg>
              </div>

              <div className="text-brand-golden-yellow mb-4 relative z-10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 opacity-30"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223zM8.25 10.875a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM10.875 12a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm4.875-1.125a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-typography-body-secondary mb-6 flex-grow italic relative z-10">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="flex items-center mt-auto pt-4 border-t border-neutral-border-primary relative z-10">
                {testimonial.authorImage && (
                  <div className="w-12 h-12 mr-4 flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={testimonial.authorImage.url}
                      alt={testimonial.authorImage.alt}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-typography-heading-primary text-sm sm:text-base">
                    {testimonial.authorName}
                  </h4>
                  <p className="text-xs sm:text-sm text-typography-body-secondary">
                    {testimonial.authorPosition}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add responsive styles and hover animations for dot patterns */}
      <style jsx>{`
        @media (max-width: 640px) {
          .dot-pattern pattern {
            transform: scale(0.75);
          }
        }

        .card-with-dots:hover .dot-container {
          opacity: 0.15;
          animation: shine 2s ease-in-out infinite;
        }

        .dot-circle {
          fill: #e5e7eb;
          transition: fill 0.3s ease;
        }

        .card-with-dots:hover .dot-circle {
          fill: var(--color-primary); /* Primary color */
        }

        @keyframes shine {
          0%,
          100% {
            opacity: 0.15;
          }
          50% {
            opacity: 0.25;
          }
        }
      `}</style>
    </section>
  );
}
