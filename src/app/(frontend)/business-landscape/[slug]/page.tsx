"use client";

// Force dynamic rendering since this page relies on client-side fetching
export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  getBusinessLandscapeIssueBySlug,
  getBusinessLandscapeArticlesByIssue,
  getBusinessLandscapeIssues,
} from "@/services/businessLandscape";
import type {
  BusinessLandscapeIssue,
  BusinessLandscapeArticle,
  Media,
} from "@/payload-types";

import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";
import PdfAccessModal from "@/components/PdfAccessModal";
import { usePdfAccess, createPdfAccessData } from "@/hooks/usePdfAccess";
import type { Document } from "@/payload-types";
import LoadingIcon from "@/components/LoadingIcon";
import BodyContentRenderer from "@/components/BodyContentRenderer";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Enhanced loading component
const LoadingSpinner = () => (
  <section className="py-16 bg-white relative overflow-hidden mt-16 md:mt-20 h-screen flex items-center justify-center">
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
          background-position: 0px 0px, 0px 0px, 0px 0px, 0px 0px, 0px 0px;
        }
        100% {
          background-position: 80px 80px, 80px 80px, 80px 80px, 80px 80px,
            80px 80px;
        }
      }
    `}</style>
    <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
      <div className="flex justify-center items-center py-16">
        <div className="text-center">
          <LoadingIcon />
          <p className="mt-4 text-gray-600">
            Loading Business Landscape Issue...
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function BusinessLandscapeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = decodeURIComponent(params.slug as string);
  const [issue, setIssue] = useState<BusinessLandscapeIssue | null>(null);
  const [articles, setArticles] = useState<BusinessLandscapeArticle[]>([]);
  const [relatedIssues, setRelatedIssues] = useState<BusinessLandscapeIssue[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // PDF Access Modal functionality
  const { isModalOpen, pdfData, closePdfAccess, handlePdfClick } =
    usePdfAccess();

  // Helper function to truncate text elegantly
  const truncateText = (text: string, maxLength: number = 180): string => {
    if (!text || text.length <= maxLength) return text || "";

    // Find the last space before maxLength to avoid cutting words
    const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
    const cutIndex =
      lastSpaceIndex > maxLength * 0.8 ? lastSpaceIndex : maxLength;

    return text.substring(0, cutIndex).trim() + "...";
  };

  // Type guard for Media objects
  const isMediaObject = (
    media: string | Media | null | undefined
  ): media is Media => {
    return (
      media !== null &&
      media !== undefined &&
      typeof media !== "string" &&
      typeof media === "object"
    );
  };

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        if (!slug) {
          setError("No issue slug provided");
          setLoading(false);
          return;
        }

        // Fetch the issue by slug
        const issueData = await getBusinessLandscapeIssueBySlug(slug);

        if (!issueData) {
          setError("Issue not found");
          setLoading(false);
          return;
        }

        setIssue(issueData);

        // Fetch articles for this issue
        const articlesData = await getBusinessLandscapeArticlesByIssue(
          issueData.id
        );

        setArticles(articlesData);

        // Fetch other issues for related section
        const allIssues = await getBusinessLandscapeIssues();
        const related = allIssues
          .filter((relatedIssue) => relatedIssue.id !== issueData.id)
          .slice(0, 3);
        setRelatedIssues(related);
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Failed to load magazine issue";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [slug]);

  // Enhanced loading state
  if (loading) {
    return <LoadingSpinner />;
  }

  // Enhanced error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center mt-16 md:mt-20">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="mb-6">
            <svg
              className="mx-auto h-16 w-16 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            Error Loading Issue
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                  clipRule="evenodd"
                />
              </svg>
              Try Again
            </button>
            <Link
              href="/business-landscape"
              className="inline-flex items-center px-6 py-3 bg-kapita-3 text-white font-medium hover:bg-opacity-90 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                  clipRule="evenodd"
                />
              </svg>
              Back to Business Landscape
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Enhanced not found state
  if (!issue) {
    return (
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 py-16 mt-16 md:mt-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-6">
            <svg
              className="mx-auto h-16 w-16 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-6">Issue Not Found</h1>
          <p className="text-gray-600 mb-8">
            The Business Landscape issue you are looking for could not be found.
            It may have been removed or the URL might be incorrect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.back()}
              className="inline-block px-6 py-3 bg-gray-600 text-white font-medium hover:bg-gray-700 transition"
            >
              Go Back
            </button>
            <Link
              href="/business-landscape"
              className="inline-block px-6 py-3 bg-kapita-3 text-white font-medium hover:bg-opacity-90 transition"
            >
              Browse All Issues
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Format the publishedAt date
  const formattedDate = new Date(issue.publishedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  // Get tags from issue
  const tags = issue.tags
    ? issue.tags.map((tag) => (typeof tag === "string" ? tag : tag.name))
    : [];

  // Handle attachments
  const attachments = issue.attachments
    ? issue.attachments.filter(
      (attachment): attachment is Document => typeof attachment !== "string"
    )
    : [];

  // Determine text direction for content only
  const titleDirection = getTextDirection(issue.title);
  const descriptionDirection = getTextDirection(issue.description);

  return (
    <>
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f3f4f6;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          transition: background-color 0.2s ease;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
          background: #6b7280;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.3s ease-out;
        }
      `}</style>
      {/* Hero Section - Responsive 2-column layout with dynamic cover image */}
      <section className="mt-16 md:mt-20 py-12">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-20 items-center">
            {/* Right Column (mobile first): Cover image */}
            <div className="order-1 lg:order-2 lg:col-span-2">
              <div className="relative w-full">
                {isMediaObject(issue.coverImage) && issue.coverImage.url ? (
                  <div className="relative w-full aspect-[2/3] overflow-hidden rounded-2xl shadow-lg">
                    <Image
                      src={issue.coverImage.url}
                      alt={issue.coverImage.alt || issue.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-300 ease-out hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="relative w-full aspect-[2/3] overflow-hidden rounded-2xl shadow-lg bg-gradient-to-br from-kapita-1/15 via-kapita-2/15 to-kapita-3/15 flex items-center justify-center">
                    <span className="text-gray-600">No Cover added</span>
                  </div>
                )}
              </div>
            </div>

            {/* Left Column: Content */}
            <div className="order-2 lg:order-1 lg:col-span-3">
              <motion.div
                className={`flex flex-col ${titleDirection === "rtl" ? "items-end" : "items-start"
                  }`}
                variants={stagger}
                initial="initial"
                animate="animate"
              >
                <motion.div className="mb-4" variants={fadeInUp}>
                  <button
                    onClick={() => router.back()}
                    className={`cursor-pointer inline-flex items-center text-kapita-1 hover:underline group ${titleDirection === "rtl" ? "flex-row-reverse" : ""
                      }`}
                  >
                    {titleDirection === "rtl" ? (
                      <motion.svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        whileHover={{ x: 2 }}
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </motion.svg>
                    ) : (
                      <motion.svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        whileHover={{ x: -2 }}
                      >
                        <path
                          fillRule="evenodd"
                          d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                          clipRule="evenodd"
                        />
                      </motion.svg>
                    )}
                    Go Back
                  </button>
                </motion.div>

                <motion.div
                  className="inline-flex items-center px-4 py-2 bg-kapita-1/10 text-kapita-1 mb-6"
                  variants={fadeInUp}
                >
                  <span className="font-medium">{issue.issueNumber}</span>
                  <span className="mx-2">•</span>
                  <span>{formattedDate}</span>
                </motion.div>

                <motion.h1
                  className="text-4xl md:text-5xl font-bold mb-4 leading-tight w-full text-gray-900"
                  variants={fadeInUp}
                  dir={titleDirection}
                  style={{
                    textAlign: titleDirection === "rtl" ? "right" : "left",
                  }}
                >
                  {issue.title}
                </motion.h1>

                <motion.div
                  className="flex flex-wrap gap-2 mb-4"
                  variants={fadeInUp}
                >
                  {tags.map((tag: string, index: number) => (
                    <motion.span
                      key={index}
                      className="text-sm px-3 py-1 bg-gray-100 text-gray-700"
                      whileHover={{
                        scale: 1.05,
                        backgroundColor: "#e5e7eb",
                      }}
                    >
                      #{tag}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.div
                  className="flex items-center text-gray-600 gap-6"
                  variants={fadeInUp}
                >
                  <span className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-2 0v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {formattedDate}
                  </span>
                  <span className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {articles.length} Article{articles.length !== 1 ? "s" : ""}
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <motion.section
        className="py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Issue Details */}
            <div className="lg:col-span-2 min-w-0 overflow-hidden">
              <motion.div
                className="bg-gray-50 p-8 mb-10 shadow-sm overflow-hidden"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold mb-4 text-kapita-1 break-words">
                  Issue Overview
                </h2>
                {issue.description ? (
                  <p
                    className="text-gray-700 text-lg break-words overflow-wrap-anywhere word-break-break-word"
                    dir={descriptionDirection}
                    style={{
                      textAlign:
                        descriptionDirection === "rtl" ? "right" : "left",
                    }}
                  >
                    {issue.description}
                  </p>
                ) : (
                  <div className="p-4 bg-gray-100 border border-gray-200 rounded">
                    <p className="text-sm text-gray-600">
                      <strong>Coming Soon:</strong> Detailed description will be
                      available shortly.
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Body Content - Flexible content blocks */}
              <BodyContentRenderer bodyContent={issue.bodyContent} />

              {/* Articles in this Issue */}
              <div className="mb-12 bg-white p-8 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-kapita-1">
                    Articles in this Issue
                  </h2>
                  {articles.length > 3 && (
                    <div className="flex items-center text-sm text-kapita-1 bg-kapita-1/10 px-3 py-1">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                      Scroll to see all {articles.length} articles
                    </div>
                  )}
                </div>
                {articles.length > 0 ? (
                  <motion.div
                    className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar"
                    style={{
                      scrollbarWidth: "thin",
                      scrollbarColor: "#9ca3af #f3f4f6",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    {articles
                      .map((article, index) => {
                        try {
                          // Validate article data structure
                          if (
                            !article ||
                            !article.id ||
                            !article.title ||
                            !article.slug
                          ) {
                            return null;
                          }

                          // Pre-calculate text directions for better performance
                          const articleTitleDirection = getTextDirection(
                            article.title || ""
                          );
                          const articleExcerptDirection = getTextDirection(
                            article.excerpt || ""
                          );

                          return (
                            <div
                              key={article.id}
                              className="animate-fade-in-up"
                              style={{
                                animationDelay: `${index * 50}ms`,
                                animationFillMode: "both",
                              }}
                            >
                              {article.articleType === "pdf" ? (
                                // Enhanced PDF Article Card
                                <motion.div
                                  className="group bg-gradient-to-br from-white to-gray-50/50 border border-gray-200 hover:border-red-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
                                  whileHover={{ y: -4 }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 300,
                                  }}
                                >
                                  <div className="p-6">
                                    <div className="flex flex-col lg:flex-row items-start lg:space-x-6 space-y-4 lg:space-y-0">
                                      {/* PDF Preview/Icon Section */}
                                      <div className="flex-shrink-0 w-full lg:w-32">
                                        {isMediaObject(article.featuredImage) &&
                                          article.featuredImage.url ? (
                                          <div className="relative w-full aspect-[4/3] lg:aspect-square overflow-hidden rounded-xl shadow-md">
                                            <Image
                                              src={article.featuredImage.url}
                                              alt={
                                                article.featuredImage.alt ||
                                                "PDF Article"
                                              }
                                              fill
                                              sizes="(max-width: 1024px) 100vw, 128px"
                                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                                              loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                          </div>
                                        ) : (
                                          <div className="w-full aspect-[4/3] lg:aspect-square bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-md flex flex-col items-center justify-center text-white relative overflow-hidden">
                                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIgZmlsbD0iI2ZmZmZmZjIwIi8+Cjwvc3ZnPgo=')] opacity-30" />
                                            <svg
                                              className="w-8 h-8 mb-2 relative z-10"
                                              fill="currentColor"
                                              viewBox="0 0 20 20"
                                            >
                                              <path
                                                fillRule="evenodd"
                                                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                                                clipRule="evenodd"
                                              />
                                            </svg>
                                            <span className="text-xs font-medium relative z-10">
                                              PDF
                                            </span>
                                          </div>
                                        )}
                                      </div>

                                      {/* Content Section */}
                                      <div className="flex-1 min-w-0">
                                        {/* Header with title and type badge */}
                                        <div className="flex items-start justify-between mb-3">
                                          <div className="flex-1 min-w-0 pr-4">
                                            <h3 className="text-xl font-bold text-gray-900 break-words leading-tight group-hover:text-red-600 transition-colors duration-200">
                                              {article.mainPdf &&
                                                typeof article.mainPdf ===
                                                "object"
                                                ? article.mainPdf.title ||
                                                article.mainPdf.filename ||
                                                "PDF Article"
                                                : "PDF Article"}
                                            </h3>
                                          </div>
                                          <span className="flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold whitespace-nowrap">
                                            <svg
                                              className="w-3 h-3 mr-1"
                                              fill="currentColor"
                                              viewBox="0 0 20 20"
                                            >
                                              <path
                                                fillRule="evenodd"
                                                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                                                clipRule="evenodd"
                                              />
                                            </svg>
                                            PDF
                                          </span>
                                        </div>

                                        {/* Excerpt */}
                                        {article.excerpt && (
                                          <p className="text-gray-600 mb-4 line-clamp-3 break-words leading-relaxed">
                                            {article.excerpt}
                                          </p>
                                        )}

                                        {/* Metadata */}
                                        <div className="flex items-center text-sm text-gray-500 space-x-6 mb-4">
                                          {article.author && (
                                            <span className="flex items-center">
                                              <svg
                                                className="w-4 h-4 mr-2"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                              >
                                                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                                              </svg>
                                              {article.author}
                                            </span>
                                          )}
                                          {article.readTime > 0 && (
                                            <span className="flex items-center">
                                              <svg
                                                className="w-4 h-4 mr-2"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                              {article.readTime} min read
                                            </span>
                                          )}
                                          {article.mainPdf &&
                                            typeof article.mainPdf ===
                                            "object" &&
                                            article.mainPdf.filesize && (
                                              <span className="flex items-center">
                                                <svg
                                                  className="w-4 h-4 mr-2"
                                                  fill="currentColor"
                                                  viewBox="0 0 20 20"
                                                >
                                                  <path
                                                    fillRule="evenodd"
                                                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                  />
                                                </svg>
                                                {(
                                                  article.mainPdf.filesize /
                                                  (1024 * 1024)
                                                ).toFixed(1)}{" "}
                                                MB
                                              </span>
                                            )}
                                        </div>

                                        {/* Download Section */}
                                        <div className="bg-gradient-to-r from-gray-50 to-red-50/30 rounded-lg p-4 border border-gray-100">
                                          <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                              <p className="text-sm text-gray-700 mb-1">
                                                <span className="font-semibold">
                                                  Download PDF
                                                </span>
                                              </p>
                                              <p className="text-xs text-gray-500">
                                                Email required for download
                                                access
                                              </p>
                                            </div>
                                            <motion.button
                                              onClick={(e) => {
                                                e.preventDefault();
                                                if (
                                                  article.mainPdf &&
                                                  typeof article.mainPdf ===
                                                  "object"
                                                ) {
                                                  const document =
                                                    article.mainPdf as Document;
                                                  const pdfData =
                                                    createPdfAccessData(
                                                      {
                                                        id: document.id,
                                                        title:
                                                          document.title ||
                                                          undefined,
                                                        filename:
                                                          document.filename ||
                                                          undefined,
                                                        url:
                                                          document.url ||
                                                          undefined,
                                                      },
                                                      "business-landscape-article",
                                                      article.id
                                                    );
                                                  handlePdfClick(pdfData)(e);
                                                }
                                              }}
                                              className="flex items-center px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 group-hover:scale-105"
                                              whileHover={{ scale: 1.02 }}
                                              whileTap={{ scale: 0.98 }}
                                            >
                                              <svg
                                                className="w-4 h-4 mr-2"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                              >
                                                <path
                                                  fillRule="evenodd"
                                                  d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                                  clipRule="evenodd"
                                                />
                                              </svg>
                                              Download
                                              <motion.svg
                                                className="w-4 h-4 ml-2"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                initial={{ x: 0 }}
                                                whileHover={{ x: 2 }}
                                                transition={{
                                                  type: "spring",
                                                  stiffness: 400,
                                                }}
                                              >
                                                <path
                                                  strokeLinecap="round"
                                                  strokeLinejoin="round"
                                                  strokeWidth={2}
                                                  d="M9 5l7 7-7 7"
                                                />
                                              </motion.svg>
                                            </motion.button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              ) : (
                                // Content articles - clickable links to individual pages
                                <Link
                                  href={`/business-landscape/${slug}/articles/${article.slug}`}
                                  className="group block p-5 border border-gray-200 hover:border-kapita-1 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 bg-white"
                                >
                                  <div className="flex flex-col md:flex-row items-start md:space-x-4 space-y-3 md:space-y-0">
                                    {isMediaObject(article.featuredImage) &&
                                      article.featuredImage.url ? (
                                      <div className="flex-shrink-0 w-full md:w-28 aspect-video md:aspect-square relative overflow-hidden">
                                        <Image
                                          src={article.featuredImage.url}
                                          alt={
                                            article.featuredImage.alt ||
                                            article.title
                                          }
                                          fill
                                          sizes="(max-width: 768px) 100vw, 112px"
                                          className="object-cover group-hover:scale-105 transition-transform duration-200"
                                          loading="lazy"
                                        />
                                      </div>
                                    ) : (
                                      <div className="flex-shrink-0 w-full md:w-28 aspect-video md:aspect-square bg-gradient-to-br from-kapita-1/20 to-kapita-1/10 flex items-center justify-center border border-kapita-1/20">
                                        <svg
                                          className="w-6 h-6 text-kapita-1/60"
                                          fill="currentColor"
                                          viewBox="0 0 20 20"
                                        >
                                          <path
                                            fillRule="evenodd"
                                            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                                            clipRule="evenodd"
                                          />
                                        </svg>
                                      </div>
                                    )}
                                    <div className="flex-1 min-w-0">
                                      <h3
                                        className="text-lg font-bold mb-2 group-hover:text-kapita-1 transition-colors break-words leading-tight"
                                        dir={articleTitleDirection}
                                        style={{
                                          textAlign:
                                            articleTitleDirection === "rtl"
                                              ? "right"
                                              : "left",
                                        }}
                                      >
                                        {article.title}
                                      </h3>
                                      <p
                                        className="text-gray-600 mb-3 line-clamp-2 break-words overflow-wrap-anywhere text-sm leading-relaxed"
                                        dir={articleExcerptDirection}
                                        style={{
                                          textAlign:
                                            articleExcerptDirection === "rtl"
                                              ? "right"
                                              : "left",
                                        }}
                                      >
                                        {article.excerpt}
                                      </p>
                                      <div className="flex items-center text-xs text-gray-500 space-x-3 flex-wrap">
                                        {/* Article Type Badge for content articles */}
                                        <span className="flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                                          <svg
                                            className="w-3 h-3 mr-1"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                          >
                                            <path
                                              fillRule="evenodd"
                                              d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z"
                                              clipRule="evenodd"
                                            />
                                          </svg>
                                          Article
                                        </span>

                                        {article.author && (
                                          <span className="flex items-center min-w-0">
                                            <svg
                                              className="w-3 h-3 mr-1 flex-shrink-0"
                                              fill="currentColor"
                                              viewBox="0 0 20 20"
                                            >
                                              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                                            </svg>
                                            <span className="truncate">
                                              {article.author}
                                            </span>
                                          </span>
                                        )}
                                        {article.readTime > 0 && (
                                          <span className="flex items-center min-w-0">
                                            <svg
                                              className="w-3 h-3 mr-1 flex-shrink-0"
                                              fill="currentColor"
                                              viewBox="0 0 20 20"
                                            >
                                              <path
                                                fillRule="evenodd"
                                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                                clipRule="evenodd"
                                              />
                                            </svg>
                                            <span className="truncate">
                                              {article.readTime} min
                                            </span>
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    <div className="flex w-full md:w-auto justify-end items-center">
                                      <div className="flex items-center text-kapita-1 text-sm font-medium group-hover:translate-x-1 transition-transform duration-200">
                                        <span className="mr-1 hidden sm:inline">
                                          Read
                                        </span>
                                        <svg
                                          className="w-4 h-4"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                          />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </Link>
                              )}
                            </div>
                          );
                        } catch {
                          return null;
                        }
                      })
                      .filter(Boolean)}
                  </motion.div>
                ) : (
                  <div className="text-center py-12">
                    <svg
                      className="w-16 h-16 text-gray-300 mx-auto mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <p className="text-gray-500">No articles available yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Issue Information */}
            <motion.div
              className="lg:col-span-1"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="bg-white p-8 shadow-sm sticky top-24">
                <h3 className="font-bold text-xl mb-6 text-kapita-1">
                  Issue Information
                </h3>

                {/* Enhanced PDF Attachments Section */}
                {attachments.length > 0 && (
                  <motion.div
                    className="mb-8 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100 overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    {/* Header */}
                    <div className="px-6 py-4 bg-white border-b border-gray-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-kapita-1 to-kapita-2 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-5 h-5 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">
                            Available Documents
                          </h4>
                          <p className="text-sm text-gray-500">
                            {attachments.length} document
                            {attachments.length !== 1 ? "s" : ""} available for
                            download
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Documents List */}
                    <div className="p-4 space-y-3">
                      {attachments.map((attachment, index) => (
                        <motion.button
                          key={attachment.id}
                          onClick={handlePdfClick(
                            createPdfAccessData(
                              {
                                id: attachment.id,
                                title: attachment.title || undefined,
                                filename: attachment.filename || undefined,
                                url: attachment.url || undefined,
                              },
                              "business-landscape-issue",
                              issue.id
                            )
                          )}
                          className="group w-full bg-white rounded-lg border border-gray-200 hover:border-kapita-1/30 hover:shadow-md transition-all duration-200 overflow-hidden"
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                        >
                          <div className="p-4 flex items-center space-x-4">
                            {/* PDF Icon */}
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center shadow-sm">
                                <svg
                                  className="w-6 h-6 text-white"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </div>
                            </div>

                            {/* Document Info */}
                            <div className="flex-1 min-w-0 text-left">
                              <h5 className="font-semibold text-gray-900 truncate group-hover:text-kapita-1 transition-colors">
                                {attachment.title ||
                                  attachment.filename ||
                                  `Document ${index + 1}`}
                              </h5>
                              {attachment.description && (
                                <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                                  {attachment.description}
                                </p>
                              )}
                              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                <span className="flex items-center space-x-1">
                                  <svg
                                    className="w-3 h-3"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                  <span>PDF</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <svg
                                    className="w-3 h-3"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                  <span>
                                    {attachment.filesize
                                      ? `${(
                                        attachment.filesize /
                                        (1024 * 1024)
                                      ).toFixed(1)} MB`
                                      : "Unknown size"}
                                  </span>
                                </span>
                              </div>
                            </div>

                            {/* Download Button */}
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-gray-100 group-hover:bg-kapita-1 rounded-lg flex items-center justify-center transition-colors">
                                <motion.svg
                                  className="w-5 h-5 text-gray-500 group-hover:text-white"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  whileHover={{ y: 1 }}
                                  transition={{
                                    type: "spring",
                                    stiffness: 400,
                                  }}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                  />
                                </motion.svg>
                              </div>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
                      <p className="text-xs text-gray-500 flex items-center">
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
                        Click any document to download. Email verification may
                        be required.
                      </p>
                    </div>
                  </motion.div>
                )}

                <div className="mb-8">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href="/contact"
                      className="w-full bg-white border-2 border-kapita-1 text-kapita-1 py-3 px-6 font-medium hover:bg-kapita-1 hover:text-white transition-all duration-300 block text-center"
                    >
                      Subscribe to Magazine
                    </Link>
                  </motion.div>
                </div>

                <div className="border-t border-gray-200 pt-6 mb-6">
                  <h4 className="font-bold text-lg mb-4">Details</h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between items-start gap-2">
                      <span className="text-gray-600 flex-shrink-0">
                        Issue:
                      </span>
                      <span className="font-medium text-right break-words min-w-0">
                        {issue.issueNumber}
                      </span>
                    </li>
                    <li className="flex justify-between items-start gap-2">
                      <span className="text-gray-600 flex-shrink-0">
                        Published:
                      </span>
                      <span className="font-medium text-right break-words min-w-0">
                        {formattedDate}
                      </span>
                    </li>
                    <li className="flex justify-between items-start gap-2">
                      <span className="text-gray-600 flex-shrink-0">
                        Articles:
                      </span>
                      <span className="font-medium text-right break-words min-w-0">
                        {articles.length} Article
                        {articles.length !== 1 ? "s" : ""}
                      </span>
                    </li>
                    {tags.length > 0 && (
                      <li className="flex justify-between items-start gap-2">
                        <span className="text-gray-600 flex-shrink-0">
                          Tags:
                        </span>
                        <span className="font-medium text-right break-words min-w-0">
                          {tags.length}
                        </span>
                      </li>
                    )}
                    {attachments.length > 0 && (
                      <li className="flex justify-between items-start gap-2">
                        <span className="text-gray-600 flex-shrink-0">
                          Attachments:
                        </span>
                        <span className="font-medium text-right break-words min-w-0">
                          {attachments.length} PDF
                          {attachments.length > 1 ? "s" : ""}
                        </span>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-bold text-lg mb-4">
                    Need Custom Analysis?
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Contact our research team to discuss your specific business
                    landscape analysis needs.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block text-kapita-3 font-medium hover:underline"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Related Issues */}
      {relatedIssues.length > 0 && (
        <motion.section
          className="py-16 bg-gray-50 relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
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
            }}
            animate={{
              backgroundPosition: ["0px 0px", "80px 80px"],
            }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
            }}
          />

          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
            <motion.div
              className="flex items-center justify-center mb-12"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <span className="inline-block px-6 py-2 bg-kapita-1 text-white text-xl md:text-2xl font-medium shadow-lg">
                  Related Issues
                </span>
                <motion.div
                  className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-kapita-2"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedIssues.map((relatedIssue, index) => {
                // Determine text direction for related issue content
                const relatedTitleDirection = getTextDirection(
                  relatedIssue.title
                );
                const relatedDescriptionDirection = getTextDirection(
                  relatedIssue.description
                );

                return (
                  <motion.div
                    key={relatedIssue.id}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={`/business-landscape/${relatedIssue.slug}`}
                      className="group relative h-full flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                    >
                      <div className="aspect-[3/4] bg-gray-200 relative overflow-hidden">
                        {isMediaObject(relatedIssue.coverImage) &&
                          relatedIssue.coverImage.url ? (
                          <Image
                            src={relatedIssue.coverImage.url}
                            alt={
                              relatedIssue.coverImage.alt || relatedIssue.title
                            }
                            fill
                            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/20 to-kapita-2/20">
                            <span className="text-kapita-1 font-medium text-sm">
                              Magazine Cover
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 bg-kapita-1 text-white py-1.5 px-3">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-sm">
                              {relatedIssue.issueNumber}
                            </span>
                            <span className="text-xs">
                              {new Date(
                                relatedIssue.publishedAt
                              ).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                              })}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 flex flex-col flex-grow">
                        <motion.h3
                          className="text-lg font-bold mb-2 group-hover:text-kapita-1 transition-colors duration-300 break-words line-clamp-2"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                          dir={relatedTitleDirection}
                          style={{
                            textAlign:
                              relatedTitleDirection === "rtl"
                                ? "right"
                                : "left",
                          }}
                        >
                          {relatedIssue.title}
                        </motion.h3>

                        <motion.div
                          className="h-px w-full bg-gradient-to-r from-kapita-1 via-kapita-2 to-transparent mb-2"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.4 }}
                        />

                        <motion.p
                          className={`text-gray-600 mb-3 flex-grow break-words overflow-wrap-anywhere text-sm ${getDirectionClasses(
                            relatedDescriptionDirection
                          )}`}
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.5 }}
                          dir={relatedDescriptionDirection}
                          style={{
                            textAlign:
                              relatedDescriptionDirection === "rtl"
                                ? "right"
                                : "left",
                          }}
                        >
                          {truncateText(relatedIssue.description, 120)}
                        </motion.p>

                        <motion.div
                          className="flex flex-wrap gap-1 mb-3"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.6 }}
                        >
                          {relatedIssue.tags
                            ?.slice(0, 1)
                            .map((tag, tagIndex) => {
                              const tagName =
                                typeof tag === "string" ? tag : tag.name;
                              const tagDirection = getTextDirection(tagName);
                              return (
                                <motion.span
                                  key={tagIndex}
                                  className={`text-xs px-2 py-0.5 bg-gray-100 text-gray-700 max-w-[120px] inline-block overflow-hidden ${getDirectionClasses(
                                    tagDirection
                                  )}`}
                                  whileHover={{ scale: 1.05 }}
                                  title={`#${tagName}`}
                                  dir={tagDirection}
                                >
                                  <span className="truncate block">
                                    #{tagName}
                                  </span>
                                </motion.span>
                              );
                            })}
                          {relatedIssue.tags &&
                            relatedIssue.tags.length > 1 && (
                              <motion.span
                                className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 flex-shrink-0"
                                whileHover={{ scale: 1.05 }}
                              >
                                +{relatedIssue.tags.length - 1}
                              </motion.span>
                            )}
                        </motion.div>

                        <motion.div
                          className="mt-auto"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.7 }}
                        >
                          <motion.div
                            className="inline-block w-full text-center py-1.5 bg-kapita-1 text-white font-medium hover:bg-opacity-90 transition text-sm"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            Read Issue
                          </motion.div>
                        </motion.div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>
      )}

      {/* PDF Access Modal */}
      {pdfData && (
        <PdfAccessModal
          isOpen={isModalOpen}
          onClose={closePdfAccess}
          pdfData={{
            id: pdfData.pdfId,
            title: pdfData.pdfTitle,
            url: pdfData.pdfUrl,
            source: pdfData.pdfSource,
            parentDocumentId: pdfData.parentDocumentId,
          }}
        />
      )}
    </>
  );
}
