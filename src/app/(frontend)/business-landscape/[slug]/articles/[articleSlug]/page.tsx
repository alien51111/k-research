"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  getBusinessLandscapeArticleBySlug,
  getBusinessLandscapeArticlesByIssue,
  getBusinessLandscapeIssueBySlug,
} from "@/services/businessLandscape";
import { RichText } from "@/components/RichText";
import type {
  BusinessLandscapeArticle,
  BusinessLandscapeIssue,
  Document,
  Media,
} from "@/payload-types";

import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";
import PdfAccessModal from "@/components/PdfAccessModal";
import { usePdfAccess, createPdfAccessData } from "@/hooks/usePdfAccess";
import LoadingIcon from "@/components/LoadingIcon";

// Animation variants with enhanced effects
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
const LoadingSpinner = ({ message = "Loading Article..." }) => (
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
          <p className="mt-4 text-gray-600">{message}</p>
        </div>
      </div>
    </div>
  </section>
);

export default function ArticleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const issueSlug = decodeURIComponent(params.slug as string);
  const articleSlug = decodeURIComponent(params.articleSlug as string);
  const [article, setArticle] = useState<BusinessLandscapeArticle | null>(null);
  const [issue, setIssue] = useState<BusinessLandscapeIssue | null>(null);
  const [otherArticles, setOtherArticles] = useState<
    BusinessLandscapeArticle[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // PDF Access Modal functionality
  const { isModalOpen, pdfData, closePdfAccess, handlePdfClick } =
    usePdfAccess();

  // Truncate text function for elegant content cutting
  const truncateText = (text: string, maxLength: number = 180): string => {
    if (!text || text.length <= maxLength) return text || "";

    // Find the last space before maxLength to avoid cutting words
    const truncated = text.substring(0, maxLength);
    const lastSpaceIndex = truncated.lastIndexOf(" ");

    if (lastSpaceIndex > maxLength * 0.8) {
      return truncated.substring(0, lastSpaceIndex) + "...";
    }

    return truncated + "...";
  };

  // Type guard for Media objects
  const isMediaObject = (
    media: string | Media | null | undefined
  ): media is Media => {
    return (
      typeof media !== "string" &&
      media !== null &&
      typeof media === "object" &&
      media !== undefined
    );
  };

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        if (!issueSlug || !articleSlug) {
          setError("No article or issue slug provided");
          setLoading(false);
          return;
        }

        // Step 1: Fetch the article using the new direct approach
        const articleData = await getBusinessLandscapeArticleBySlug(
          issueSlug,
          articleSlug
        );

        if (!articleData) {
          setError("Article not found or doesn't belong to this issue");
          setLoading(false);
          return;
        }

        setArticle(articleData);

        // Step 2: Fetch the issue information for context
        const issueData = await getBusinessLandscapeIssueBySlug(issueSlug);

        if (issueData) {
          setIssue(issueData);
        }

        // Step 3: Fetch other articles from the same issue (if issue exists)
        if (issueData) {
          const allArticles = await getBusinessLandscapeArticlesByIssue(
            issueData.id
          );
          const others = allArticles.filter((a) => a.id !== articleData.id);
          setOtherArticles(others);
        } else {
          setOtherArticles([]);
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Failed to load article";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [issueSlug, articleSlug]);

  // Enhanced loading state
  if (loading) {
    return <LoadingSpinner message="Loading Business Landscape Article..." />;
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
            Error Loading Article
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
            {issue && (
              <Link
                href={`/business-landscape/${issueSlug}`}
                className="inline-flex items-center px-6 py-3 bg-gray-600 text-white font-medium hover:bg-gray-700 transition"
              >
                Back to Issue
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Enhanced not found state
  if (!article) {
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
                d="M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-6">Article Not Found</h1>
          <p className="text-gray-600 mb-8">
            The article you are looking for could not be found or may not belong
            to this issue.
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
              Browse Business Landscape
            </Link>
            <Link
              href={`/business-landscape/${issueSlug}`}
              className="inline-block px-6 py-3 bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              View Issue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Format the date
  const formattedDate = new Date(article.publishedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  // Handle attachments
  const attachments = article.attachments
    ? article.attachments.filter(
        (attachment): attachment is Document => typeof attachment !== "string"
      )
    : [];

  // Determine text direction for article content
  const titleDirection = getTextDirection(article.title || "");
  const excerptDirection = getTextDirection(article.excerpt || "");
  const authorDirection = getTextDirection(article.author || "");

  return (
    <>
      {/* Hero Section with Background Image and Parallax */}
      <section className="relative text-white py-24 overflow-hidden mt-16 md:mt-20 min-h-[400px] flex items-center">
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0 z-0">
          {isMediaObject(article.featuredImage) && article.featuredImage.url ? (
            <Image
              src={article.featuredImage.url}
              alt={
                article.featuredImage.alt ||
                article.title ||
                "Business Landscape Article"
              }
              fill
              className="object-cover object-center"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-kapita-1 to-kapita-3"></div>
          )}
          <motion.div
            className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
          <motion.div
            className={`flex flex-col max-w-5xl ${
              titleDirection === "rtl" ? "items-end" : "items-start"
            }`}
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            {/* Breadcrumb Navigation */}
            <motion.nav
              className="flex items-center space-x-2 text-sm mb-4"
              variants={fadeInUp}
            >
              <Link
                href="/business-landscape"
                className="text-white/80 hover:text-white transition-colors"
              >
                Business Landscape
              </Link>
              <span className="text-white/60">›</span>
              <Link
                href={`/business-landscape/${issueSlug}`}
                className="text-white/80 hover:text-white transition-colors"
              >
                {issue?.title || "Business Landscape"}
              </Link>
              <span className="text-white/60">›</span>
              <span className="text-white">
                {article.title || "Untitled Article"}
              </span>
            </motion.nav>

            <motion.div className="mb-4" variants={fadeInUp}>
              <button
                onClick={() => router.back()}
                className={`cursor-pointer inline-flex items-center text-white hover:underline group ${
                  titleDirection === "rtl" ? "flex-row-reverse" : ""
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
              className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm mb-6"
              variants={fadeInUp}
            >
              <span className="font-medium">
                {issue?.issueNumber || "Issue"}
              </span>
              <span className="mx-2">•</span>
              <span>Article</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4 leading-tight w-full"
              variants={fadeInUp}
              dir={titleDirection}
              style={{ textAlign: titleDirection === "rtl" ? "right" : "left" }}
            >
              {article.title || "Untitled Article"}
            </motion.h1>

            <motion.div
              className="flex items-center text-white/80 space-x-4"
              variants={fadeInUp}
            >
              <span className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
                {article.author || "Unknown Author"}
              </span>
              <span className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
                {formattedDate}
              </span>
              {article.readTime > 0 && (
                <span className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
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
            </motion.div>
          </motion.div>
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
            {/* Left Column - Article Content */}
            <div className="lg:col-span-2 min-w-0 overflow-hidden">
              <motion.div
                className="bg-gray-50 p-8 mb-10 shadow-sm overflow-hidden"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold mb-4 text-kapita-1 break-words">
                  Article Summary
                </h2>
                <p
                  className={`text-gray-700 text-lg break-words overflow-wrap-anywhere word-break-break-word ${getDirectionClasses(
                    excerptDirection
                  )}`}
                  dir={excerptDirection}
                  style={{
                    textAlign: excerptDirection === "rtl" ? "right" : "left",
                    unicodeBidi: "isolate",
                  }}
                >
                  {article.excerpt || "No excerpt available"}
                </p>
              </motion.div>

              {/* Display main content */}
              <motion.div
                className="mb-12 bg-white p-8 overflow-hidden"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {article.articleType === "pdf" && article.mainPdf ? (
                  // PDF-based article display
                  <div className="text-center">
                    <div className="mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                        <svg
                          className="w-8 h-8 text-red-600"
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
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        PDF Article
                      </h3>
                      <p className="text-gray-600 mb-6">
                        This article is available as a PDF document. Click below
                        to access the full content.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const document = article.mainPdf as Document;
                        if (document) {
                          const pdfData = createPdfAccessData(
                            {
                              id: document.id,
                              title: document.title || undefined,
                              filename: document.filename || undefined,
                              url: document.url || undefined,
                            },
                            "business-landscape-article",
                            article.id
                          );
                          handlePdfClick(pdfData);
                        }
                      }}
                      className="inline-flex items-center px-8 py-4 bg-kapita-3 text-white font-semibold hover:bg-opacity-90 transition duration-200 shadow-md hover:shadow-lg"
                    >
                      <svg
                        className="w-5 h-5 mr-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Download PDF Article
                    </button>

                    <div className="mt-6 text-sm text-gray-500 space-y-1">
                      <p>
                        File size:{" "}
                        {article.mainPdf &&
                        typeof article.mainPdf === "object" &&
                        "filesize" in article.mainPdf &&
                        article.mainPdf.filesize
                          ? `${
                              Math.round(
                                ((article.mainPdf.filesize as number) /
                                  1024 /
                                  1024) *
                                  100
                              ) / 100
                            } MB`
                          : "Unknown"}
                      </p>
                      {article.mainPdf &&
                        typeof article.mainPdf === "object" &&
                        "filename" in article.mainPdf && (
                          <p>File name: {article.mainPdf.filename}</p>
                        )}
                    </div>
                  </div>
                ) : (
                  // Content-based article display (existing logic)
                  <div className="prose prose-lg prose-gray max-w-none break-words overflow-wrap-anywhere directional-rich-text">
                    {article.content ? (
                      (() => {
                        try {
                          // Validate content structure before rendering
                          if (
                            !article.content ||
                            typeof article.content !== "object" ||
                            !article.content.root ||
                            !article.content.root.children ||
                            !Array.isArray(article.content.root.children)
                          ) {
                            throw new Error("Invalid content structure");
                          }

                          return (
                            <RichText
                              data={article.content}
                              className="text-gray-700 break-words overflow-wrap-anywhere"
                            />
                          );
                        } catch {
                          // Fallback to excerpt if RichText fails
                          return (
                            <div
                              className={`text-gray-700 leading-relaxed break-words overflow-wrap-anywhere ${getDirectionClasses(
                                excerptDirection
                              )}`}
                              dir={excerptDirection}
                              style={{
                                textAlign:
                                  excerptDirection === "rtl" ? "right" : "left",
                                unicodeBidi: "isolate",
                              }}
                            >
                              <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded">
                                <p className="text-sm text-blue-800 mb-2">
                                  <strong>Article Preview:</strong> Full content
                                  loading. Here&apos;s the article summary.
                                </p>
                              </div>
                              {article.excerpt || "No excerpt available"}
                            </div>
                          );
                        }
                      })()
                    ) : (
                      <div
                        className={`text-gray-700 leading-relaxed break-words overflow-wrap-anywhere ${getDirectionClasses(
                          excerptDirection
                        )}`}
                        dir={excerptDirection}
                        style={{
                          textAlign:
                            excerptDirection === "rtl" ? "right" : "left",
                          unicodeBidi: "isolate",
                        }}
                      >
                        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded">
                          <p className="text-sm text-blue-800">
                            <strong>Article Summary:</strong> Here&apos;s the
                            key information from this article.
                          </p>
                        </div>
                        {article.excerpt || "No excerpt available"}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column - Article Information */}
            <motion.div
              className="lg:col-span-1"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className=" p-8 shadow-sm sticky top-24">
                <h3 className="font-bold text-xl mb-6 text-kapita-1">
                  Article Information
                </h3>

                <div className="mb-8">
                  {/* PDF Attachments */}
                  {attachments.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-lg mb-4 text-gray-800">
                        Available Documents
                      </h4>
                      <div className="space-y-3">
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
                                "business-landscape-article",
                                article.id // Pass the article ID as parentDocumentId
                              )
                            )}
                            className="flex items-center w-full bg-kapita-3 text-white py-3 px-4 font-medium hover:bg-opacity-90 transition group cursor-pointer"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <motion.svg
                              className="w-5 h-5 mr-3 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              xmlns="http://www.w3.org/2000/svg"
                              whileHover={{ y: 2 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <path
                                fillRule="evenodd"
                                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                clipRule="evenodd"
                              />
                            </motion.svg>
                            <div className="flex-1 text-left min-w-0">
                              <div className="font-medium break-words">
                                {attachment.title ||
                                  attachment.filename ||
                                  `Document ${index + 1}`}
                              </div>
                              {attachment.description && (
                                <div className="text-sm opacity-80 break-words">
                                  {attachment.description}
                                </div>
                              )}
                              <div className="text-xs opacity-70">
                                PDF •{" "}
                                {attachment.filesize
                                  ? Math.round(attachment.filesize / 1024) +
                                    " KB"
                                  : "Unknown size"}
                              </div>
                            </div>
                            <motion.svg
                              className="w-4 h-4 ml-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              whileHover={{ x: 3 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </motion.svg>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href="/contact"
                      className="w-full bg-white border-2 border-kapita-1 text-kapita-1 py-3 px-6 font-medium hover:bg-kapita-1 hover:text-white transition-all duration-300 block text-center"
                    >
                      Request More Information
                    </Link>
                  </motion.div>
                </div>

                <div className="border-t border-gray-200 pt-6 mb-6">
                  <h4 className="font-bold text-lg mb-4">Details</h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between items-start gap-2">
                      <span className="text-gray-600 flex-shrink-0">
                        Author:
                      </span>
                      <span
                        className={`font-medium text-right break-words min-w-0 ${getDirectionClasses(
                          authorDirection
                        )}`}
                        dir={authorDirection}
                        style={{
                          textAlign:
                            authorDirection === "rtl" ? "right" : "left",
                          unicodeBidi: "isolate",
                        }}
                      >
                        {article.author || "Unknown Author"}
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
                        Issue:
                      </span>
                      <span className="font-medium text-right break-words min-w-0">
                        <Link
                          href={`/business-landscape/${issueSlug}`}
                          className="text-kapita-3 hover:underline break-words"
                        >
                          {issue?.issueNumber || "Issue"}
                        </Link>
                      </span>
                    </li>
                    {article.readTime > 0 && (
                      <li className="flex justify-between items-start gap-2">
                        <span className="text-gray-600 flex-shrink-0">
                          Read Time:
                        </span>
                        <span className="font-medium text-right break-words min-w-0">
                          {article.readTime} min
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

      {/* Other Articles from Same Issue */}
      {otherArticles.length > 0 && (
        <section className="py-16 bg-gray-50 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: `
                radial-gradient(circle at 0% 0%, var(--kapita-1) 1.2px, transparent 1.2px),
                radial-gradient(circle at 25% 25%, var(--kapita-2) 1.2px, transparent 1.2px),
                radial-gradient(circle at 50% 50%, var(--kapita-3) 1.2px, transparent 1.2px)
              `,
              backgroundSize: "80px 80px",
            }}
          />

          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
            <motion.div
              className="flex items-center justify-center mb-12"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="relative">
                <span className="inline-block px-6 py-2 bg-kapita-1 text-white text-xl md:text-2xl font-medium shadow-lg">
                  More from {issue?.issueNumber || "this Issue"}
                </span>
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-kapita-2" />
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {otherArticles.map((otherArticle, index) => {
                // Determine text direction for each article
                const articleTitleDirection = getTextDirection(
                  otherArticle.title || ""
                );
                const articleExcerptDirection = getTextDirection(
                  otherArticle.excerpt || ""
                );
                const articleAuthorDirection = getTextDirection(
                  otherArticle.author || ""
                );

                return (
                  <motion.div
                    key={otherArticle.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={`/business-landscape/${issueSlug}/articles/${otherArticle.slug}`}
                      className="group relative h-full flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 border border-gray-100 min-h-[28rem]"
                    >
                      {/* Author Tag */}
                      <div className="absolute top-4 left-4 z-20">
                        <span
                          className={`inline-flex items-center px-3 py-1 bg-kapita-1 text-white text-xs font-semibold capitalize tracking-wider max-w-[200px] ${getDirectionClasses(
                            articleAuthorDirection
                          )}`}
                        >
                          <svg
                            className="w-3 h-3 mr-1 flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                          </svg>
                          <span
                            className="truncate"
                            dir={articleAuthorDirection}
                          >
                            {otherArticle.author || "Unknown Author"}
                          </span>
                        </span>
                      </div>

                      {/* Image Section */}
                      <div className="relative aspect-[16/9] overflow-hidden">
                        {isMediaObject(otherArticle.featuredImage) &&
                        otherArticle.featuredImage.url ? (
                          <Image
                            src={otherArticle.featuredImage.url}
                            alt={
                              otherArticle.featuredImage.alt ||
                              otherArticle.title ||
                              "Untitled Article"
                            }
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/20 to-kapita-2/20">
                            <span className="text-kapita-1 font-medium">
                              Article Image
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </div>

                      {/* Content Section */}
                      <div className="flex-grow flex flex-col p-6">
                        <div className="mb-2">
                          <span className="text-sm text-gray-500 flex items-center">
                            <svg
                              className="w-4 h-4 mr-1 text-kapita-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            {new Date(
                              otherArticle.publishedAt
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                        </div>

                        <h3
                          className={`text-xl font-bold mb-3 group-hover:text-kapita-1 transition-colors duration-200 break-words ${getDirectionClasses(
                            articleTitleDirection
                          )}`}
                          dir={articleTitleDirection}
                          style={{
                            textAlign:
                              articleTitleDirection === "rtl"
                                ? "right"
                                : "left",
                          }}
                        >
                          {otherArticle.title || "Untitled Article"}
                        </h3>

                        <div className="h-px w-full bg-gradient-to-r from-kapita-1 via-kapita-2 to-transparent mb-3" />

                        <p
                          className={`text-gray-600 mb-4 flex-grow break-words overflow-wrap-anywhere ${getDirectionClasses(
                            articleExcerptDirection
                          )}`}
                          dir={articleExcerptDirection}
                          style={{
                            textAlign:
                              articleExcerptDirection === "rtl"
                                ? "right"
                                : "left",
                          }}
                        >
                          {truncateText(
                            otherArticle.excerpt || "No excerpt available",
                            120
                          )}
                        </p>

                        {/* Read More Button */}
                        <div className="mt-auto pt-3 border-t border-gray-100">
                          <div className="flex justify-end">
                            <span className="inline-flex items-center text-kapita-1 font-medium group-hover:translate-x-1 transition-transform duration-200">
                              Read Article
                              <svg
                                className="h-4 w-4 ml-1 group-hover:ml-2 transition-all duration-200"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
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
