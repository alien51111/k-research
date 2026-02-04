/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

// Force dynamic rendering since this page relies on client-side fetching
export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getPublicationBySlug, getPublications } from "@/services/publications";
import type { ResearchArticle } from "@/types";

import { RichText } from "@/components/RichText";
import type { Publication, Document, Media } from "@/payload-types";
import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";
import PdfAccessModal from "@/components/PdfAccessModal";
import { usePdfAccess, createPdfAccessData } from "@/hooks/usePdfAccess";
import LoadingIcon from "@/components/LoadingIcon";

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

export default function ResearchDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [research, setResearch] = useState<Publication | null>(null);
  const [relatedResearch, setRelatedResearch] = useState<ResearchArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // PDF Access Modal functionality
  const { isModalOpen, pdfData, closePdfAccess, handlePdfClick } =
    usePdfAccess();

  // Type guard for Media objects
  const isMediaObject = (thumbnail: string | Media): thumbnail is Media => {
    return (
      typeof thumbnail !== "string" &&
      thumbnail !== null &&
      typeof thumbnail === "object"
    );
  };

  // Helper function to truncate text elegantly
  const truncateText = (text: string, maxLength: number = 180): string => {
    if (!text || text.length <= maxLength) return text || "";

    // Find the last space before maxLength to avoid cutting words
    const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
    const cutIndex =
      lastSpaceIndex > maxLength * 0.7 ? lastSpaceIndex : maxLength;

    return text.substring(0, cutIndex).trim() + "...";
  };

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const slug = params.slug as string;

        if (!slug) {
          setError("No publication slug provided");
          setLoading(false);
          return;
        }

        // Fetch the research article by slug
        const result = await getPublicationBySlug(slug);
        setResearch(result as unknown as Publication);

        // Fetch related research - filtering by slug and status
        const allResearchResult = await getPublications();
        const related = allResearchResult
          .filter((item) => {
            // Exclude current publication by comparing both ID and slug
            const currentSlug = result?.slug;
            const itemSlug = item.slug;

            // Also exclude draft publications - only show published ones
            const isPublished = (item as any).status === "published";

            return (
              itemSlug !== currentSlug &&
              itemSlug !== String(params.slug) &&
              isPublished
            );
          })
          .slice(0, 3);
        setRelatedResearch(related);
      } catch (error) {
        console.error("Error fetching research data:", error);
        setError(
          error instanceof Error
            ? error.message
            : "Failed to load research article"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [params.slug]);

  if (loading) {
    return (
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
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-center items-center py-16">
            <div className="text-center">
              <LoadingIcon />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center mt-16 md:mt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link
            href="/publications"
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
            Back to Publications
          </Link>
        </div>
      </div>
    );
  }

  if (!research) {
    return (
      <div className="container mx-auto px-4 py-16 h-screen flex items-center justify-center">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-6">Research Not Found</h1>
          <p className="text-gray-600 mb-8">
            The research you are looking for could not be found. It may have
            been removed or the URL might be incorrect.
          </p>
          <button
            onClick={() => router.back()}
            className="inline-block px-6 py-3 bg-kapita-3 text-white font-medium hover:bg-opacity-90 transition"
          >
            Back to Research
          </button>
        </div>
      </div>
    );
  }

  // Extract tags from research data
  const tags = research.tags
    ? research.tags.map((tag) => (typeof tag === "string" ? tag : tag.name))
    : [];

  // Get the first author name if available
  const authorName = "Kapita Research Team"; // Default since no authors field in current schema

  // Format the date
  const formattedDate = new Date(research.publishedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  // Handle attachments
  const attachments = research.attachments
    ? research.attachments.filter(
      (attachment): attachment is Document => typeof attachment !== "string"
    )
    : [];

  // Determine text direction for content only
  const titleDirection = getTextDirection(research.title);

  return (
    <>
      {/* Hero Section - Responsive 2-column layout with dynamic cover image */}
      <section className="mt-16 md:mt-20 py-12">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-20 items-center">
            {/* Right Column (mobile first): Cover image */}
            <div className="order-1 lg:order-2 lg:col-span-2">
              <div className="relative w-full">
                {isMediaObject(research.thumbnail) && research.thumbnail.url ? (
                  <div className="relative w-full aspect-[2/3] overflow-hidden rounded-2xl shadow-lg">
                    <Image
                      src={research.thumbnail.url}
                      alt={research.thumbnail.alt || research.title}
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
                  <span className="font-medium">Publication</span>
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
                  {research.title}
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
                    >
                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                    </svg>
                    {authorName}
                  </span>
                </motion.div>

                <motion.div
                  className="mt-6 text-gray-700 leading-relaxed text-lg"
                  variants={fadeInUp}
                  dir={titleDirection}
                  style={{
                    textAlign: titleDirection === "rtl" ? "right" : "left",
                  }}
                >
                  {research.description}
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
            {/* Left Column - Publication Details */}
            <div className="lg:col-span-2 min-w-0 overflow-hidden">
              <motion.div
                className="bg-gray-50 p-8 mb-10 shadow-sm overflow-hidden"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-kapita-1">
                    Publication Overview
                  </h2>
                  <div className="flex items-center text-gray-600">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {formattedDate}
                  </div>
                </div>
                <div
                  className="text-gray-700 leading-relaxed text-lg"
                  dir={titleDirection}
                  style={{
                    textAlign: titleDirection === "rtl" ? "right" : "left",
                  }}
                >
                  {research.description}
                </div>
              </motion.div>

              {/* Display main content */}
              <motion.div
                className="mb-12 bg-white p-8 shadow-sm overflow-hidden"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-kapita-1">
                    Full Content
                  </h2>
                </div>
                {research.body ? (
                  <RichText data={research.body} className="text-gray-700" />
                ) : (
                  <div className="text-gray-700 leading-relaxed">
                    <p className="text-gray-500 italic">
                      Full content will be displayed here when available in the admin panel.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column - Share and Related Content */}
            <motion.div
              className="lg:col-span-1"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="bg-white p-8 shadow-sm sticky top-24">
                <h3 className="font-bold text-xl mb-6 text-kapita-1">
                  Publication Information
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
                                "publication",
                                research.id
                              )
                            )}
                            className="flex items-center w-full bg-kapita-3 text-white py-3 px-4 font-medium hover:bg-opacity-90 transition group cursor-pointer rounded-lg"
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

                  <div className="border-t border-gray-200 pt-6 mb-6">
                    <h4 className="font-bold text-lg mb-4 text-kapita-1">Actions</h4>
                    <div className="space-y-3">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          href="/contact"
                          className="w-full bg-kapita-1 text-white py-3 px-6 font-medium hover:bg-opacity-90 transition-all duration-300 block text-center rounded-lg"
                        >
                          Request More Information
                        </Link>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          href="/publications"
                          className="w-full bg-white border-2 border-kapita-1 text-kapita-1 py-3 px-6 font-medium hover:bg-kapita-1 hover:text-white transition-all duration-300 block text-center rounded-lg"
                        >
                          View All Publications
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6 mb-6">
                  <h4 className="font-bold text-lg mb-4 text-kapita-1">Publication Details</h4>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <span className="text-gray-600 font-medium">Author:</span>
                      <span className="font-medium text-right">{authorName}</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <span className="text-gray-600 font-medium">Published:</span>
                      <span className="font-medium text-right">{formattedDate}</span>
                    </div>
                    {research.category && (
                      <div className="flex items-start justify-between">
                        <span className="text-gray-600 font-medium">Category:</span>
                        <span className="font-medium text-right">
                          {typeof research.category === "string"
                            ? research.category
                            : research.category.name}
                        </span>
                      </div>
                    )}
                    {attachments.length > 0 && (
                      <div className="flex items-start justify-between">
                        <span className="text-gray-600 font-medium">Documents:</span>
                        <span className="font-medium text-right">
                          {attachments.length} PDF
                          {attachments.length > 1 ? "s" : ""}
                        </span>
                      </div>
                    )}
                    {tags.length > 0 && (
                      <div className="flex items-start justify-between">
                        <span className="text-gray-600 font-medium">Tags:</span>
                        <span className="font-medium text-right">{tags.length}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h4 className="font-bold text-lg mb-4 text-kapita-1">
                    Need Custom Research?
                  </h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Contact our research team to discuss your specific research
                    needs and objectives. We provide tailored analysis for your business.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center text-kapita-3 font-medium hover:underline group"
                  >
                    Contact Research Team
                    <svg
                      className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Related Research */}
      {relatedResearch.length > 0 && (
        <section className="py-16 bg-gray-50 relative overflow-hidden">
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
                  Related Publications
                </span>
                <motion.div
                  className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-kapita-2 "
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedResearch.map((item, index) => {
                // Determine text direction for content only
                const titleDirection = getTextDirection(item.title);
                const descriptionDirection = getTextDirection(item.description);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={`/publications/${item.slug}`}
                      className="group relative h-full flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 min-h-[28rem]"
                    >
                      {/* Category Tag */}
                      <motion.div
                        className="absolute top-4 left-4 z-20"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.2 }}
                      >
                        {(() => {
                          // Get the first tag from the item
                          const itemTags = (item as any).tags;
                          if (itemTags && itemTags.length > 0) {
                            const firstTag = itemTags[0];
                            const tagName =
                              typeof firstTag === "string"
                                ? firstTag
                                : firstTag.name;

                            return (
                              <span
                                className={`inline-flex items-center px-3 py-1 bg-kapita-1 text-white text-xs font-semibold capitalize tracking-wider ${getDirectionClasses(
                                  getTextDirection(tagName)
                                )}`}
                                dir={getTextDirection(tagName)}
                              >
                                <svg
                                  className="w-3 h-3 mr-1"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M9.243 3.03a1 1 0 01.727 1.213L9.53 6h2.94l.56-2.243a1 1 0 111.94.486L14.53 6H17a1 1 0 110 2h-2.97l-1 4H15a1 1 0 110 2h-2.47l-.56 2.242a1 1 0 11-1.94-.485L10.47 14H7.53l-.56 2.242a1 1 0 11-1.94-.485L5.47 14H3a1 1 0 110-2h2.97l1-4H5a1 1 0 110-2h2.47l.56-2.243a1 1 0 011.213-.727zM9.03 8l-1 4h2.938l1-4H9.031z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                {tagName}
                              </span>
                            );
                          }

                          // Fallback to category if no tags
                          const category = (item as any).category;
                          if (category) {
                            const categoryName =
                              typeof category === "string"
                                ? category
                                : category.name;
                            return (
                              <span
                                className={`inline-flex items-center px-3 py-1 bg-kapita-2 text-white text-xs font-semibold capitalize tracking-wider ${getDirectionClasses(
                                  getTextDirection(categoryName)
                                )}`}
                                dir={getTextDirection(categoryName)}
                              >
                                <svg
                                  className="w-3 h-3 mr-1"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M7 2a1 1 0 00-.707 1.707L7 4.414v3.758a1 1 0 01-.293.707l-4 4C.817 14.769 2.156 18 4.828 18h10.343c2.673 0 4.012-3.231 2.122-5.121l-4-4A1 1 0 0113 8.172V4.414l.707-.707A1 1 0 0013 2H7zm2 6.172V4h2v4.172a3 3 0 00.879 2.12l1.027 1.028a4 4 0 00-2.171.102l-.47.156a4 4 0 01-2.53 0l-.563-.187a1.993 1.993 0 00-.306-.084l1.063-1.063A3 3 0 009 8.172z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                {categoryName}
                              </span>
                            );
                          }

                          return null;
                        })()}
                      </motion.div>

                      {/* Image Section */}
                      <div className="aspect-[2/3] bg-gray-200 relative overflow-hidden">
                        {item.thumbnail?.url ? (
                          <Image
                            src={item.thumbnail.url}
                            alt={item.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/20 to-kapita-2/20">
                            <span className="text-kapita-1 font-medium">
                              Publication Image
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                      </div>

                      {/* Content Section */}
                      <div className="flex-grow flex flex-col p-6 justify-between">
                        <motion.div
                          className="mb-2"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                        >
                          <span className="text-sm text-gray-500 flex items-center">
                            <svg
                              className="w-4 h-4 mr-1 text-kapita-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            {new Date(item.publishedAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )}
                          </span>
                        </motion.div>

                        <motion.h3
                          className={`text-xl font-bold mb-3 group-hover:text-kapita-1 transition-colors duration-300 ${getDirectionClasses(
                            titleDirection
                          )}`}
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.4 }}
                          dir={titleDirection}
                        >
                          {item.title}
                        </motion.h3>

                        <motion.div
                          className="h-px w-full bg-gradient-to-r from-kapita-1 via-kapita-2 to-transparent mb-3"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.5 }}
                        />

                        <motion.div
                          className={`text-gray-600 mb-4 flex-grow leading-relaxed ${getDirectionClasses(
                            descriptionDirection
                          )}`}
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.6 }}
                          dir={descriptionDirection}
                          style={{
                            textAlign:
                              descriptionDirection === "rtl" ? "right" : "left",
                            unicodeBidi: "isolate",
                            minHeight: "4.5rem", // Ensure consistent card height
                            display: "flex",
                            alignItems: "flex-start",
                          }}
                        >
                          <p className="w-full">
                            {truncateText(
                              (item as unknown as any).short_description ||
                              item.description ||
                              "",
                              200
                            )}
                          </p>
                        </motion.div>

                        {/* Read More Button */}
                        <motion.div
                          className="mt-auto pt-3 border-t border-gray-100"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.7 }}
                        >
                          <div className="flex justify-end">
                            <motion.span
                              className="inline-flex items-center text-kapita-1 font-medium group-hover:translate-x-1 transition-transform duration-300"
                              whileHover={{ x: 5 }}
                            >
                              Read More
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 ml-1 group-hover:ml-2 transition-all duration-300"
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
                            </motion.span>
                          </div>
                        </motion.div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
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
