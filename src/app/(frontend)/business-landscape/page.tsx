"use client";

// Force dynamic rendering since this page relies on client-side fetching
export const dynamic = "force-dynamic";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  getBusinessLandscapeIssues,
  getBusinessLandscapeIssuesPaginated,
  type BusinessLandscapeIssuesPaginatedResponse,
} from "@/services/businessLandscape";
import type { BusinessLandscapeIssue, Media } from "@/payload-types";

import { getTextDirection, getDirectionClasses } from "@/utils/textDirection";
import BusinessLandscapePagination from "@/components/BusinessLandscapePagination";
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

// Define the predefined sectors list
const SECTORS = [
  "Retail & E-commerce",
  "Telecom & Technology",
  "Banking & Financial Services",
  "Healthcare & Pharma",
  "Energy & Oil/Gas",
  "FMCG",
  "Real Estate & Construction",
  "Education & Training",
  "Tourism",
  "Automotive",
];

export default function BusinessLandscape() {
  // Search states
  const [inputTerm, setInputTerm] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // debounced term
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);

  // Data states
  const [issues, setIssues] = useState<BusinessLandscapeIssue[]>([]);
  const [isLoading, setIsLoading] = useState(true); // initial full-page load
  const [isFetching, setIsFetching] = useState(false); // subsequent fetches
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginationData, setPaginationData] =
    useState<BusinessLandscapeIssuesPaginatedResponse | null>(null);
  const [latestIssue, setLatestIssue] = useState<BusinessLandscapeIssue | null>(
    null
  );

  // Suggestions
  const [allIssues, setAllIssues] = useState<BusinessLandscapeIssue[]>([]);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const inputWrapperRef = useRef<HTMLDivElement | null>(null);
  const isInitialLoadRef = useRef(true);

  // Helper function to truncate text elegantly
  const truncateText = (text: string, maxLength: number = 180): string => {
    if (text.length <= maxLength) return text;
    const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
    const cutIndex =
      lastSpaceIndex > maxLength * 0.8 ? lastSpaceIndex : maxLength;
    return text.substring(0, cutIndex).trim() + "...";
  };

  // Highlight query matches in a text
  const getHighlighted = (text: string, query: string) => {
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "ig");
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      regex.test(part) ? (
        <mark key={idx} className="bg-yellow-200 text-black rounded px-0.5">
          {part}
        </mark>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  };

  // Type guard for Media objects
  const isMediaObject = (
    coverImage: string | Media | null | undefined
  ): coverImage is Media => {
    return (
      coverImage !== null &&
      coverImage !== undefined &&
      typeof coverImage !== "string" &&
      typeof coverImage === "object"
    );
  };

  // Load all issues once for latest, suggestions, and live filtering while typing
  useEffect(() => {
    async function loadAll() {
      try {
        const all = await getBusinessLandscapeIssues();
        setAllIssues(all);
        if (all.length > 0) {
          const latest = all.reduce((prev, current) => {
            const a = parseInt(prev.issueNumber) || 0;
            const b = parseInt(current.issueNumber) || 0;
            return b > a ? current : prev;
          });
          setLatestIssue(latest);
        }
      } catch (err) {
        console.error("Error loading all issues:", err);
      }
    }
    loadAll();
  }, []);

  // Debounce search input -> searchTerm (3 seconds) for server fetch
  useEffect(() => {
    if (!inputTerm.trim()) return; // empty handled immediately in handleInputChange
    const handle = setTimeout(() => {
      setSearchTerm(inputTerm);
      setCurrentPage(1);
    }, 3000);
    return () => clearTimeout(handle);
  }, [inputTerm]);

  // Fetch paginated data based on debounced search term and filters
  useEffect(() => {
    let cancelled = false;
    async function fetchPaginated() {
      try {
        if (isInitialLoadRef.current) {
          setIsLoading(true);
          isInitialLoadRef.current = false;
        } else {
          setIsFetching(true);
        }
        const paginatedData = await getBusinessLandscapeIssuesPaginated({
          page: currentPage,
          limit: 8,
          search: searchTerm,
          sectors: selectedSectors,
        });
        if (cancelled) return;
        setPaginationData(paginatedData);
        setIssues(paginatedData.docs);
      } catch (error) {
        console.error("Error:", error);
        setError("Failed to load business landscape issues");
      } finally {
        if (cancelled) return;
        setIsLoading(false);
        setIsFetching(false);
      }
    }
    fetchPaginated();
    return () => {
      cancelled = true;
    };
  }, [currentPage, searchTerm, selectedSectors]);

  // Suggestions and live filtering
  const normalized = inputTerm.trim().toLowerCase();
  const liveFiltered = normalized
    ? allIssues.filter((iss) => {
      const title = iss.title?.toLowerCase() || "";
      const desc = iss.description?.toLowerCase() || "";
      const tags = (iss.tags || [])
        .map((t) => (typeof t === "string" ? t : t?.name || ""))
        .join(" ")
        .toLowerCase();
      const num =
        iss.issueNumber?.toLowerCase?.() || String(iss.issueNumber || "");
      // Apply sector filter client-side too for live view
      const sectorOk =
        selectedSectors.length === 0 ||
        selectedSectors.some((s) =>
          `${title} ${desc} ${tags}`.includes(s.toLowerCase())
        );
      return (
        sectorOk &&
        (title.includes(normalized) ||
          desc.includes(normalized) ||
          tags.includes(normalized) ||
          num.includes(normalized))
      );
    })
    : [];

  const suggestions = normalized ? liveFiltered.slice(0, 6) : [];

  // Suggestions open/close handlers
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (
        inputWrapperRef.current &&
        !inputWrapperRef.current.contains(e.target as Node)
      ) {
        setSuggestionsOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Handle sector selection
  const toggleSector = (sector: string) => {
    const newSectors = selectedSectors.includes(sector)
      ? selectedSectors.filter((s) => s !== sector)
      : [...selectedSectors, sector];

    setSelectedSectors(newSectors);
    setCurrentPage(1);
  };

  // Handle search input change (show live suggestions/results, no fetch yet)
  const handleInputChange = (value: string) => {
    setInputTerm(value);
    if (value.trim() === "") {
      setSearchTerm("");
      setCurrentPage(1);
      setSuggestionsOpen(false);
    } else {
      setSuggestionsOpen(true);
    }
  };

  // Apply suggestion immediately (skip debounce)
  const applySuggestion = (value: string) => {
    setInputTerm(value);
    setSearchTerm(value);
    setCurrentPage(1);
    setSuggestionsOpen(false);
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const issuesSection = document.getElementById("issues-section");
    if (issuesSection) {
      issuesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isLoading) {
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
            href="/"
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
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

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
      <motion.section
        className="py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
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
              <motion.ul
                className="grid grid-cols-2 gap-3 text-gray-700"
                variants={stagger}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                {[
                  "Business Leaders",
                  "Investors",
                  "Government Officials",
                  "Corporates",
                  "Financial Institutions",
                  "International Organizations",
                  "Young Professionals",
                ].map((audience, index) => (
                  <motion.li
                    key={audience}
                    className="flex items-center"
                    variants={fadeInUp}
                    transition={{ delay: index * 0.1 }}
                  >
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
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            <motion.div
              className="flex justify-center"
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href={
                  latestIssue
                    ? `/business-landscape/${latestIssue.slug}`
                    : "/business-landscape"
                }
                className="block"
              >
                <motion.div
                  className="h-96 w-64 bg-gray-200 relative shadow-lg overflow-hidden cursor-pointer"
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Magazine Cover Image */}
                  {latestIssue &&
                    isMediaObject(latestIssue.coverImage) &&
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
                  <motion.div
                    className="absolute top-4 left-4 bg-kapita-1 text-white px-3 py-1 text-sm font-medium shadow-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    Latest Issue
                  </motion.div>

                  {/* Issue Information Overlay */}
                  {latestIssue &&
                    (() => {
                      // Determine text direction for latest issue content
                      const latestTitleDirection = getTextDirection(
                        latestIssue.title
                      );
                      const latestDescriptionDirection = getTextDirection(
                        latestIssue.description
                      );

                      return (
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                          <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                          >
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
                          </motion.div>
                        </div>
                      );
                    })()}
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Filter and Search Section */}
      <motion.section
        className="py-10 bg-gray-50 relative overflow-hidden"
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
                Magazine Issues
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

          <motion.div
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="w-full md:w-1/3" ref={inputWrapperRef}>
              <label
                htmlFor="search"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Search issues
              </label>
              <div className="relative">
                <motion.input
                  type="text"
                  id="search"
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent shadow-sm"
                  placeholder="Search by keyword..."
                  value={inputTerm}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSuggestionsOpen(false);
                    if (e.key === "Enter") {
                      if (suggestions.length > 0) {
                        applySuggestion(suggestions[0].title);
                      } else {
                        setSearchTerm(inputTerm);
                        setCurrentPage(1);
                        setSuggestionsOpen(false);
                      }
                    }
                  }}
                  onFocus={() => inputTerm && setSuggestionsOpen(true)}
                  whileFocus={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                {suggestionsOpen && suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 shadow-lg z-10 rounded-md overflow-hidden">
                    <div className="max-h-60 overflow-auto">
                      {suggestions.map((sugg) => (
                        <button
                          key={sugg.id}
                          type="button"
                          onClick={() => applySuggestion(sugg.title)}
                          className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                          title={sugg.title}
                        >
                          <span className="block truncate">{sugg.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {isFetching && (
                <div className="mt-2 text-sm text-gray-500">
                  Updating results…
                </div>
              )}
            </div>

            <div className="w-full md:w-2/3">
              <div className="flex flex-col">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sectors
                </label>
                <div className="flex flex-wrap gap-2">
                  {SECTORS.map((sector) => (
                    <motion.button
                      key={sector}
                      onClick={() => toggleSector(sector)}
                      className={`px-3 py-1 text-sm transition shadow-sm ${selectedSectors.includes(sector)
                        ? "bg-kapita-1 text-white"
                        : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                        }`}
                      whileHover={{ scale: 1.05, y: -1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {sector}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mb-2 text-gray-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {paginationData?.totalDocs || 0}{" "}
            {(paginationData?.totalDocs || 0) === 1 ? "issue" : "issues"} found
          </motion.div>
        </div>
      </motion.section>

      {/* Magazine Issues Display */}
      <motion.section
        id="issues-section"
        className="py-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          {(() => {
            // Decide which dataset to show: live filtered while typing, or server paginated when idle
            const showingLive =
              inputTerm.trim() !== "" && inputTerm !== searchTerm;
            const dataset = showingLive ? liveFiltered.slice(0, 24) : issues;

            if (dataset.length > 0) {
              return (
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${isFetching && !showingLive ? "opacity-70" : "opacity-100"
                    }`}
                >
                  {dataset.map((issue, index) => {
                    const titleDirection = getTextDirection(issue.title);
                    const descriptionDirection = getTextDirection(
                      issue.description
                    );
                    const showHighlight = inputTerm.trim().length > 0;
                    const highlightedTitle = showHighlight
                      ? getHighlighted(issue.title || "", inputTerm)
                      : issue.title;
                    const highlightedDesc = showHighlight
                      ? getHighlighted(
                        truncateText(issue.description || ""),
                        inputTerm
                      )
                      : truncateText(issue.description || "");

                    return (
                      <motion.div
                        key={issue.id}
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={`/business-landscape/${issue.slug}`}
                          className="group relative h-full flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                        >
                          <div className="aspect-[2/3] bg-gray-200 relative overflow-hidden">
                            {issue.coverImage &&
                              isMediaObject(issue.coverImage) ? (
                              <Image
                                src={issue.coverImage.url || ""}
                                alt={issue.coverImage.alt || issue.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                              />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/20 to-kapita-2/20">
                                <span className="text-kapita-1 font-medium">
                                  Magazine Cover
                                </span>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 bg-kapita-1 text-white py-2 px-4">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">
                                  {issue.issueNumber}
                                </span>
                                <span className="text-sm">
                                  {new Date(
                                    issue.publishedAt
                                  ).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="p-6 flex flex-col flex-grow">
                            <motion.h3
                              className={`text-xl font-bold mb-3 group-hover:text-kapita-1 transition-colors duration-300 break-words ${getDirectionClasses(
                                titleDirection
                              )}`}
                              initial={{ y: 10, opacity: 0 }}
                              whileInView={{ y: 0, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 + 0.3 }}
                              dir={titleDirection}
                            >
                              {highlightedTitle}
                            </motion.h3>

                            <motion.div
                              className="h-px w-full bg-gradient-to-r from-kapita-1 via-kapita-2 to-transparent mb-3"
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 + 0.4 }}
                            />

                            <motion.p
                              className={`text-gray-600 mb-4 flex-grow leading-relaxed ${getDirectionClasses(
                                descriptionDirection
                              )}`}
                              initial={{ y: 10, opacity: 0 }}
                              whileInView={{ y: 0, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 + 0.5 }}
                              dir={descriptionDirection}
                              style={{
                                textAlign:
                                  descriptionDirection === "rtl"
                                    ? "right"
                                    : "left",
                              }}
                            >
                              {highlightedDesc}
                            </motion.p>

                            <motion.div
                              className="flex flex-wrap gap-2 mb-4"
                              initial={{ y: 10, opacity: 0 }}
                              whileInView={{ y: 0, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 + 0.6 }}
                            >
                              {issue.tags?.slice(0, 2).map((tag, tagIndex) => {
                                const tagName =
                                  typeof tag === "string" ? tag : tag.name;
                                const tagDirection = getTextDirection(tagName);
                                return (
                                  <motion.span
                                    key={tagIndex}
                                    className={`text-xs px-2 py-1 bg-gray-100 text-gray-700 max-w-[140px] inline-block overflow-hidden ${getDirectionClasses(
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
                              {issue.tags && issue.tags.length > 2 && (
                                <motion.span
                                  className="text-xs px-2 py-1 bg-gray-100 text-gray-700 flex-shrink-0"
                                  whileHover={{ scale: 1.05 }}
                                >
                                  +{issue.tags.length - 2} more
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
                                className="inline-block w-full text-center py-2 bg-kapita-1 text-white font-medium hover:bg-opacity-90 transition"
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
              );
            }

            return (
              <motion.div
                className="text-center py-12"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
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
                <h3 className="text-xl font-bold mb-2">No issues found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search or filter criteria to find what
                  you&apos;re looking for.
                </p>
                {selectedSectors.length > 0 && (
                  <motion.button
                    onClick={() => setSelectedSectors([])}
                    className="mt-4 px-4 py-2 bg-kapita-1 text-white shadow-sm"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear Filters
                  </motion.button>
                )}
              </motion.div>
            );
          })()}

          {/* Pagination (disabled during live typing view) */}
          {paginationData &&
            paginationData.totalPages > 1 &&
            inputTerm === searchTerm && (
              <div className="mt-12">
                <BusinessLandscapePagination
                  currentPage={currentPage}
                  totalPages={paginationData.totalPages}
                  onPageChange={handlePageChange}
                  hasNextPage={paginationData.hasNextPage}
                  hasPrevPage={paginationData.hasPrevPage}
                  totalDocs={paginationData.totalDocs}
                  startItem={(currentPage - 1) * paginationData.limit + 1}
                  endItem={Math.min(
                    currentPage * paginationData.limit,
                    paginationData.totalDocs
                  )}
                  isLoading={isFetching}
                />
              </div>
            )}
        </div>
      </motion.section>

      {/* 
        Subscription Section
        <motion.section
          className="py-16 bg-gray-100 relative overflow-hidden"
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
              className="max-w-4xl mx-auto bg-white p-12 shadow-lg"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <motion.h2
                className="text-3xl font-bold mb-6 text-center text-kapita-1"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Subscribe to Business Landscape
              </motion.h2>
              <motion.p
                className="text-lg text-gray-700 mb-8 text-center break-words overflow-wrap-anywhere"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Stay informed about Iraq&apos;s private sector developments with
                our quarterly magazine. Available in print and digital formats.
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <motion.div
                  className="border border-gray-200 p-6 text-center shadow-sm"
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <h3 className="text-xl font-bold mb-2">Digital Subscription</h3>
                  <p className="text-4xl font-bold text-kapita-1 mb-2">
                    $49
                    <span className="text-base font-normal text-gray-600">
                      /year
                    </span>
                  </p>
                  <ul className="mb-8 space-y-3 text-gray-700 text-left">
                    {[
                      "4 digital issues per year",
                      "Access to digital archive of past issues",
                      "Exclusive online content",
                    ].map((feature, index) => (
                      <motion.li
                        key={feature}
                        className="flex items-start"
                        initial={{ x: -10, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-2 text-kapita-1 flex-shrink-0 mt-0.5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="break-words">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  className="border border-kapita-1 p-6 text-center relative shadow-sm"
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <motion.div
                    className="absolute top-0 left-1/2 bg-kapita-1 text-white px-3 py-1 text-sm transform -translate-y-1/2 -translate-x-1/2"
                    whileHover={{ scale: 1.05 }}
                  >
                    Most Popular
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">Print + Digital</h3>
                  <p className="text-4xl font-bold text-kapita-1 mb-2">
                    $89
                    <span className="text-base font-normal text-gray-600">
                      /year
                    </span>
                  </p>
                  <ul className="mb-8 space-y-3 text-gray-700 text-left">
                    {[
                      "4 print issues delivered to your address",
                      "Digital access to all issues",
                      "Priority access to Business Landscape events",
                      "Exclusive subscriber-only content",
                    ].map((feature, index) => (
                      <motion.li
                        key={feature}
                        className="flex items-start"
                        initial={{ x: -10, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 mr-2 text-kapita-1 flex-shrink-0 mt-0.5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="break-words">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div
                className="text-center"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <Link
                    href="/contact"
                    className="inline-block px-8 py-4 bg-kapita-1 text-white font-bold hover:bg-opacity-90 transition shadow-lg"
                  >
                    Subscribe Now
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div> 
        </motion.section>
        
        
        
         
      */}
    </>
  );
}
