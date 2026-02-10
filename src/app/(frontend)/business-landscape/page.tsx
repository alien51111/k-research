import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { getPayload } from "payload";
import config from "../../../../payload.config";
import type { BusinessLandscapeIssue } from "@/payload-types";
import { isMediaObject } from "@/utils/payload";
import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";
import BusinessLandscapeClient from "./BusinessLandscapeClient";

// ISR: Revalidate every hour (3600 seconds)
export const revalidate = 3600;

type Args = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    sectors?: string | string[];
  }>;
};

export default async function BusinessLandscape({ searchParams }: Args) {
  const parsedParams = await searchParams;
  const currentPage = Number(parsedParams.page) || 1;
  const searchTerm = parsedParams.search || "";
  const sectors = parsedParams.sectors
    ? Array.isArray(parsedParams.sectors)
      ? parsedParams.sectors
      : [parsedParams.sectors]
    : [];

  // Helper to truncate text elegantly
  const truncateText = (text: string, maxLength: number = 180): string => {
    if (text.length <= maxLength) return text;
    const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
    const cutIndex =
      lastSpaceIndex > maxLength * 0.8 ? lastSpaceIndex : maxLength;
    return text.substring(0, cutIndex).trim() + "...";
  };

  // Initial data fetch on the server using Payload Local API with Search Params
  let initialPaginatedData = {
    docs: [] as BusinessLandscapeIssue[],
    totalDocs: 0,
    limit: 8,
    totalPages: 0,
    page: 1,
    pagingCounter: 1,
    hasPrevPage: false,
    hasNextPage: false,
    prevPage: null as number | null,
    nextPage: null as number | null,
  };

  try {
    const payload = await getPayload({ config });

    // Construct valid Payload queries
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {
      and: [
        {
          status: {
            equals: "published",
          },
        },
      ],
    };

    if (searchTerm) {
      where.and.push({
        or: [
          {
            title: {
              like: searchTerm,
            },
          },
          {
            description: {
              like: searchTerm,
            },
          },
        ],
      });
    }

    if (sectors.length > 0) {
      where.and.push({
        sectors: {
          in: sectors,
        },
      });
    }

    const result = await payload.find({
      collection: "business_landscape_issues",
      where,
      sort: "-publishedAt",
      limit: 8,
      page: currentPage,
      depth: 1,
      select: {
        title: true,
        slug: true,
        issueNumber: true,
        publishedAt: true,
        description: true,
        coverImage: true,
        tags: true,
      },
    });

    // The result.docs will now only contain the selected fields.
    // We can cast it to BusinessLandscapeIssue[] or let it be partial.
    const sanitizedDocs = result.docs as BusinessLandscapeIssue[];

    initialPaginatedData = {
      docs: sanitizedDocs,
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      page: result.page || 1,
      pagingCounter: result.pagingCounter || 1,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage ?? null,
      nextPage: result.nextPage ?? null,
    };
  } catch (error) {
    console.error("Error fetching business landscape issues:", error);
  }

  if (!initialPaginatedData || initialPaginatedData.docs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center mt-16 md:mt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No content available</h2>
          <p className="text-gray-600 mb-6">We couldn&apos;t find any business landscape issues.</p>
          <Link href="/" className="inline-flex items-center px-6 py-3 bg-kapita-3 text-white font-medium hover:bg-opacity-90 transition">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const latestIssue = initialPaginatedData.docs[0];

  return (
    <>
      {/* Page Header */}
      <section className="bg-kapita-1 text-white mt-16 md:mt-20 py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center">
          <h1 className="text-4xl font-bold mb-2">Business Landscape</h1>
          <h2 className="text-2xl mb-4">Magazine</h2>
          <p className="text-lg max-w-3xl mx-auto">
            Iraq&apos;s leading publication capturing critical developments in
            the private sector
          </p>
        </div>
      </section>

      {/* Magazine Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-kapita-1">
                About Business Landscape
              </h2>
              <p className="text-lg text-gray-700 mb-6 break-words overflow-wrap-anywhere">
                Business Landscape is a leading Iraqi publication by Kapita,
                dedicated to capturing critical developments in Iraq&apos;s
                private sector. The quarterly magazine, published in both Arabic
                and English, is accessible online and offline, reaching a wide
                spectrum of readers.
              </p>
              <p className="text-lg text-gray-700 mb-6 break-words overflow-wrap-anywhere">
                Each issue offers focused insights on key economic topics and
                industry sectors, featuring in-depth analysis, interviews with
                business leaders, and coverage of emerging trends.
              </p>
              <h3 className="text-xl font-bold mb-4 text-kapita-1">
                Our Audience
              </h3>
              <ul className="grid grid-cols-2 gap-3 text-gray-700">
                {[
                  "Business Leaders",
                  "Investors",
                  "Government Officials",
                  "Corporates",
                  "Financial Institutions",
                  "International Organizations",
                  "Young Professionals",
                ].map((audience) => (
                  <li key={audience} className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-2 text-kapita-1 flex-shrink-0"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="break-words">{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <Link
                href={`/business-landscape/${latestIssue.slug}`}
                className="block"
              >
                <div className="h-96 w-64 bg-gray-200 relative shadow-lg overflow-hidden cursor-pointer hover:scale-102 hover:-translate-y-1 transition-all">
                  {/* Magazine Cover Image */}
                  {isMediaObject(latestIssue.coverImage) &&
                    latestIssue.coverImage.url ? (
                    <Image
                      src={latestIssue.coverImage.url}
                      alt={latestIssue.coverImage.alt || latestIssue.title}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 1024px) 100vw, 320px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-kapita-1/20 to-kapita-3/20">
                      <span className="text-gray-500 font-medium">
                        Magazine Cover
                      </span>
                    </div>
                  )}

                  {/* Overlay with gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Latest Issue Badge */}
                  <div className="absolute top-4 left-4 bg-kapita-1 text-white px-3 py-1 text-sm font-medium shadow-lg">
                    Latest Issue
                  </div>

                  {/* Issue Information Overlay */}
                  {(() => {
                    // Determine text direction for latest issue content
                    const latestTitleDirection = getTextDirection(
                      latestIssue.title
                    );
                    const latestDescriptionDirection = getTextDirection(
                      latestIssue.description
                    );

                    return (
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <div className="mb-2">
                          <span className="text-xs font-medium bg-white/20 px-2 py-1 backdrop-blur-sm">
                            {latestIssue.issueNumber}
                          </span>
                          <span className="text-xs ml-2 opacity-90">
                            {new Date(
                              latestIssue.publishedAt
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                            })}
                          </span>
                        </div>
                        <h4
                          className="text-sm font-bold leading-tight mb-1 break-words"
                          dir={latestTitleDirection}
                          style={{
                            textAlign:
                              latestTitleDirection === "rtl"
                                ? "right"
                                : "left",
                          }}
                        >
                          {latestIssue.title}
                        </h4>
                        <p
                          className={`text-xs opacity-90 leading-relaxed break-words ${getDirectionClasses(
                            latestDescriptionDirection
                          )}`}
                          dir={latestDescriptionDirection}
                          style={{
                            textAlign:
                              latestDescriptionDirection === "rtl"
                                ? "right"
                                : "left",
                          }}
                        >
                          {truncateText(latestIssue.description, 120)}
                        </p>
                      </div>
                    );
                  })()}
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Component for interactive parts */}
      <Suspense fallback={<div className="min-h-[600px]" />}>
        <BusinessLandscapeClient initialData={initialPaginatedData} />
      </Suspense>
    </>
  );
}
