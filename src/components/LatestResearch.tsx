"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import type { ResearchArticle } from "@/types";
import { getLatestResearch } from "@/services/publications";
import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";
import LoadingIcon from "./LoadingIcon";

// Helper function to check if thumbnail is a Media object
const isMediaObject = (obj: unknown): obj is { url: string; width?: number; height?: number; alt?: string } => {
  return typeof obj === "object" && obj !== null && "url" in obj;
};

/**
 * Enhanced LatestResearch Component with Arabic Support
 *
 * This component now includes:
 * 1. Arabic text direction detection and styling
 * 2. Improved content truncation with elegant handling
 * 3. Mixed language support for titles and descriptions
 * 4. Proper RTL/LTR alignment based on content language
 * 5. Category and tag text direction support
 * 6. Server-side data pre-fetching support via initialData prop
 *
 * How text direction works:
 * - getTextDirection() analyzes each text piece individually
 * - Arabic content gets RTL direction and right alignment
 * - English content gets LTR direction and left alignment
 * - Mixed content is handled gracefully per element
 *
 * Why this approach:
 * - Per-element text direction for accurate display
 * - Better user experience for Arabic readers
 * - Maintains visual consistency across languages
 * - Elegant content truncation without harsh cuts
 */

interface LatestResearchProps {
  initialData?: ResearchArticle[];
}

export default function LatestResearch({ initialData }: LatestResearchProps) {
  const [researchArticles, setResearchArticles] = useState<ResearchArticle[]>(
    initialData || []
  );
  const [isLoading, setIsLoading] = useState(!initialData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Skip fetch if we have initial data from server
    if (initialData && initialData.length > 0) {
      return;
    }

    async function fetchLatestResearch() {
      try {
        setIsLoading(true);
        setError(null);
        const latestResearch = await getLatestResearch();
        setResearchArticles(latestResearch);
      } catch (error) {
        console.error("Error fetching latest research:", error);
        setError("Failed to load latest research");
      } finally {
        setIsLoading(false);
      }
    }

    fetchLatestResearch();
  }, [initialData]);

  // Helper function to truncate text elegantly
  const truncateText = (text: string, maxLength: number = 180): string => {
    if (text.length <= maxLength) return text;

    // Find the last space before maxLength to avoid cutting words
    const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
    const cutIndex =
      lastSpaceIndex > maxLength * 0.8 ? lastSpaceIndex : maxLength;

    return text.substring(0, cutIndex).trim() + "...";
  };

  // Loading state with beautiful spinning animation
  if (isLoading) {
    return (
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
          <div className="flex items-center justify-center mb-12">
            <div className="relative">
              <span className="inline-block px-6 py-2 bg-kapita-1 text-white text-xl md:text-2xl font-medium shadow-lg">
                Latest Research
              </span>
            </div>
          </div>
          <div className="flex justify-center items-center py-16">
            <LoadingIcon />
          </div>
        </div>
      </section>
    );
  }

  // Error state with helpful message
  if (error) {
    return (
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
          <div className="flex items-center justify-center mb-12">
            <div className="relative">
              <span className="inline-block px-6 py-2 bg-kapita-1 text-white text-xl md:text-2xl font-medium shadow-lg">
                Latest Research
              </span>
            </div>
          </div>
          <div className="text-center py-16">
            <div className="text-red-600 text-lg font-medium mb-4">
              Unable to load research
            </div>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  // Empty state when no research is found
  if (researchArticles.length === 0) return null;

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 0% 0%, var(--kapita-1) 1.2px, transparent 1.2px),
            radial-gradient(circle at 25% 25%, var(--kapita-2) 1.2px, transparent 1.2px),
            radial-gradient(circle at 50% 50%, var(--kapita-3) 1.2px, transparent 1.2px),
            radial-gradient(circle at 75% 75%, var(--kapita-4) 1.2px, transparent 1.2px),
            radial-gradient(circle at 100% 100%, var(--kapita-1) 1.2px, transparent 1.2px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.25,
          animation: "gradientMove 20s linear infinite",
        }}
      ></div>
      <style jsx global>{`
        @keyframes gradientMove {
          0% {
            background-position:
              0px 0px,
              0px 0px,
              0px 0px,
              0px 0px,
              0px 0px;
          }
          100% {
            background-position:
              80px 80px,
              80px 80px,
              80px 80px,
              80px 80px,
              80px 80px;
          }
        }
      `}</style>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
        <div className="flex items-center justify-center mb-12">
          <div className="relative">
            <span className="inline-block px-6 py-2 bg-kapita-1 text-white text-xl md:text-2xl font-medium shadow-lg">
              Latest Research
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchArticles.map((item) => {
            // Detect text direction for title and description
            const titleDirection = getTextDirection(item.title);
            const descriptionDirection = getTextDirection(
              item.description || ""
            );

            return (
              <Link
                key={item.id}
                href={`/publications/${item.slug}`}
                className="group relative flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                {/* Category Tag */}
                {item.category && (
                  <div className="absolute top-4 left-4 z-20">
                    <span
                      className={`inline-flex items-center px-3 py-1 bg-kapita-1 text-white text-xs font-semibold capitalize tracking-wider ${getDirectionClasses(
                        getTextDirection(item.category.name)
                      )}`}
                      dir={getTextDirection(item.category.name)}
                    >
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {item.category.name}
                    </span>
                  </div>
                )}

                {/* Image Section */}
                {(() => {
                  const thumbnail = item.thumbnail;
                  const isLandscape = isMediaObject(thumbnail) && thumbnail.width && thumbnail.height
                    ? thumbnail.width > thumbnail.height
                    : false;

                  const containerAspect = isLandscape ? "aspect-[4/3]" : "aspect-[2/3]";
                  const imageFit = isLandscape ? "object-contain bg-gray-50/50" : "object-cover";

                  return (
                    <div className={`relative w-full ${containerAspect} overflow-hidden bg-gray-100 transition-all duration-500`}>
                      {isMediaObject(thumbnail) && thumbnail.url ? (
                        <Image
                          src={thumbnail.url}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`${imageFit} transform group-hover:scale-110 transition-transform duration-500`}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-kapita-1 to-kapita-3 flex items-center justify-center">
                          <span className="text-white font-medium">Research</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black opacity-10 group-hover:opacity-0 transition-opacity duration-300"></div>
                    </div>
                  );
                })()}

                {/* Content Section */}
                <div className="p-6 flex-grow">
                  {/* Title with direction support */}
                  <h3
                    className={`text-xl font-bold mb-3 group-hover:text-kapita-1 transition-colors duration-300 ${getDirectionClasses(
                      titleDirection
                    )}`}
                    dir={titleDirection}
                  >
                    {item.title}
                  </h3>

                  {/* Description with elegant truncation and direction support */}
                  {item.description && (
                    <p
                      className={`text-gray-600 mb-4 leading-relaxed ${getDirectionClasses(
                        descriptionDirection
                      )}`}
                      dir={descriptionDirection}
                      style={{
                        textAlign:
                          descriptionDirection === "rtl" ? "right" : "left",
                      }}
                    >
                      {truncateText(item.description)}
                    </p>
                  )}

                  {/* Tags with direction support */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags?.map((tag) => {
                      const tagDirection = getTextDirection(tag.name);
                      return (
                        <span
                          key={tag.id}
                          className={`text-xs px-2 py-1 bg-gray-100 text-gray-700 ${getDirectionClasses(
                            tagDirection
                          )}`}
                          dir={tagDirection}
                        >
                          #{tag.name}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Footer Section */}
                <div className="p-6 pt-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(item.publishedAt).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-kapita-1 font-medium group-hover:underline">
                      Read More
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
