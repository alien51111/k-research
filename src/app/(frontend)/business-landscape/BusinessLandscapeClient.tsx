"use client";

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

const fadeInUp = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
};

interface BusinessLandscapeClientProps {
    initialData: BusinessLandscapeIssuesPaginatedResponse;
    allIssues?: BusinessLandscapeIssue[];
}

export default function BusinessLandscapeClient({ initialData }: BusinessLandscapeClientProps) {
    const [inputTerm, setInputTerm] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSectors, setSelectedSectors] = useState<string[]>([]);

    // Cache for pagination: key = stringified params, value = response
    const pagesCache = useRef<Record<string, BusinessLandscapeIssuesPaginatedResponse>>({});

    // Current display state
    const [issues, setIssues] = useState<BusinessLandscapeIssue[]>(initialData.docs);
    const [isFetching, setIsFetching] = useState(false);
    const [currentPage, setCurrentPage] = useState(initialData.page);
    const [paginationData, setPaginationData] = useState<BusinessLandscapeIssuesPaginatedResponse>(initialData);

    // Search suggestions
    const [suggestions, setSuggestions] = useState<BusinessLandscapeIssue[]>([]);
    const [suggestionsOpen, setSuggestionsOpen] = useState(false);
    const inputWrapperRef = useRef<HTMLDivElement | null>(null);

    // Initialize cache with initial data synchronously
    if (Object.keys(pagesCache.current).length === 0) {
        const cacheKey = JSON.stringify({ page: 1, limit: 8, search: "", sectors: [] });
        // Store initial data in cache to prevent immediate re-fetch
        pagesCache.current[cacheKey] = initialData;
    }

    const truncateText = (text: string, maxLength: number = 180): string => {
        if (!text || text.length <= maxLength) return text || "";
        const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
        const cutIndex = lastSpaceIndex > maxLength * 0.8 ? lastSpaceIndex : maxLength;
        return text.substring(0, cutIndex).trim() + "...";
    };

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

    const isMediaObject = (coverImage: string | Media | null | undefined): coverImage is Media => {
        return (
            coverImage !== null &&
            coverImage !== undefined &&
            typeof coverImage !== "string" &&
            typeof coverImage === "object"
        );
    };

    // Debounce search input
    useEffect(() => {
        const handle = setTimeout(() => {
            if (inputTerm.trim() !== searchTerm) {
                setSearchTerm(inputTerm.trim());
                setCurrentPage(1); // Reset to page 1 on new search
            }
        }, 500);
        return () => clearTimeout(handle);
    }, [inputTerm, searchTerm]);

    // Fetch search suggestions (lightweight)
    useEffect(() => {
        if (inputTerm.trim().length < 2) {
            setSuggestions([]);
            return;
        }

        const fetchSuggestions = async () => {
            try {
                // Fetch strictly for suggestions - low limit, specific fields if possible
                const result = await getBusinessLandscapeIssuesPaginated({
                    page: 1,
                    limit: 5,
                    search: inputTerm,
                });
                setSuggestions(result.docs);
            } catch (error) {
                console.error("Error fetching suggestions:", error);
            }
        };

        const timer = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timer);
    }, [inputTerm]);

    // Main Data Fetching Effect
    useEffect(() => {
        const params = {
            page: currentPage,
            limit: 8,
            search: searchTerm,
            sectors: selectedSectors,
        };
        const cacheKey = JSON.stringify(params);

        // Check Cache First
        if (pagesCache.current[cacheKey]) {
            const cachedData = pagesCache.current[cacheKey];
            setPaginationData(cachedData);
            setIssues(cachedData.docs);
            return;
        }

        let cancelled = false;
        async function fetchPaginated() {
            try {
                setIsFetching(true);
                const result = await getBusinessLandscapeIssuesPaginated(params);
                if (cancelled) return;

                // Update Cache and State
                pagesCache.current[cacheKey] = result;
                setPaginationData(result);
                setIssues(result.docs);
            } catch (error) {
                console.error("Error:", error);
            } finally {
                if (cancelled) return;
                setIsFetching(false);
            }
        }
        fetchPaginated();
        return () => {
            cancelled = true;
        };
    }, [currentPage, searchTerm, selectedSectors]);

    const prefetchPage = async (page: number) => {
        if (page < 1 || page > paginationData.totalPages) return;

        const params = {
            page,
            limit: 8,
            search: searchTerm,
            sectors: selectedSectors,
        };
        const cacheKey = JSON.stringify(params);

        if (pagesCache.current[cacheKey]) return;

        try {
            const result = await getBusinessLandscapeIssuesPaginated(params);
            pagesCache.current[cacheKey] = result;
        } catch (error) {
            console.error("Prefetch error:", error);
        }
    };

    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (inputWrapperRef.current && !inputWrapperRef.current.contains(e.target as Node)) {
                setSuggestionsOpen(false);
            }
        }
        document.addEventListener("mousedown", onDocClick);
        return () => document.removeEventListener("mousedown", onDocClick);
    }, []);

    const toggleSector = (sector: string) => {
        const newSectors = selectedSectors.includes(sector)
            ? selectedSectors.filter((s) => s !== sector)
            : [...selectedSectors, sector];
        setSelectedSectors(newSectors);
        setCurrentPage(1);
    };

    const handleInputChange = (value: string) => {
        setInputTerm(value);
        setSuggestionsOpen(value.trim() !== "");
    };

    const applySuggestion = (value: string) => {
        setInputTerm(value);
        setSearchTerm(value); // Immediate update on selection
        setCurrentPage(1);
        setSuggestionsOpen(false);
    };

    const handlePageChange = (page: number) => {
        if (page === currentPage) return;
        setCurrentPage(page);
        // Instant scroll for faster feel during pagination
        window.scrollTo({
            top: (document.getElementById("issues-section")?.offsetTop || 0) - 100,
            behavior: "instant" as ScrollBehavior,
        });
    };

    return (
        <>
            <section className="py-10 bg-gray-50 relative overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
                    <div className="flex items-center justify-center mb-12">
                        <div className="relative">
                            <span className="inline-block px-6 py-2 bg-kapita-1 text-white text-xl md:text-2xl font-medium shadow-lg">
                                Magazine Issues
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
                        <div className="w-full md:w-1/3" ref={inputWrapperRef}>
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                                Search issues
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    id="search"
                                    className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent shadow-sm"
                                    placeholder="Search by keyword..."
                                    value={inputTerm}
                                    onChange={(e) => handleInputChange(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Escape") setSuggestionsOpen(false);
                                        if (e.key === "Enter") {
                                            if (suggestions.length > 0 && suggestionsOpen) {
                                                applySuggestion(suggestions[0].title);
                                            } else {
                                                setSearchTerm(inputTerm);
                                                setCurrentPage(1);
                                                setSuggestionsOpen(false);
                                            }
                                        }
                                    }}
                                    onFocus={() => inputTerm && setSuggestionsOpen(true)}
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
                        </div>

                        <div className="w-full md:w-2/3">
                            <div className="flex flex-col">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Sectors
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {SECTORS.map((sector) => (
                                        <button
                                            key={sector}
                                            onClick={() => toggleSector(sector)}
                                            className={`px-3 py-1 text-sm transition shadow-sm ${selectedSectors.includes(sector)
                                                ? "bg-kapita-1 text-white"
                                                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                                                }`}
                                        >
                                            {sector}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mb-2 text-gray-600">
                        {paginationData?.totalDocs || 0}{" "}
                        {(paginationData?.totalDocs || 0) === 1 ? "issue" : "issues"} found
                    </div>
                </div>
            </section>

            <section id="issues-section" className="py-10 min-h-[600px]">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    {(() => {
                        if (issues.length > 0) {
                            return (
                                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ${isFetching ? "opacity-70 transition-opacity duration-50" : "opacity-100"}`}>
                                    {issues.map((issue, index) => {
                                        const titleDirection = getTextDirection(issue.title);
                                        const descriptionDirection = getTextDirection(issue.description);
                                        const showHighlight = searchTerm.trim().length > 0;
                                        const highlightedTitle = showHighlight ? getHighlighted(issue.title || "", searchTerm) : issue.title;
                                        const highlightedDesc = showHighlight ? getHighlighted(truncateText(issue.description || ""), searchTerm) : truncateText(issue.description || "");

                                        return (
                                            <motion.div key={issue.id} variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.15 }}>
                                                <Link
                                                    href={`/business-landscape/${issue.slug}`}
                                                    className="group relative h-full flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                                                >
                                                    {(() => {
                                                        const coverImage = issue.coverImage;
                                                        const isLandscape = coverImage && isMediaObject(coverImage) && coverImage.width && coverImage.height
                                                            ? coverImage.width > coverImage.height
                                                            : false;

                                                        const containerAspect = isLandscape ? "aspect-[4/3]" : "aspect-[2/3]";
                                                        const imageFit = isLandscape ? "object-contain bg-gray-50/50" : "object-cover";
                                                        const containerBg = isLandscape ? "bg-gray-50/50" : "bg-gray-200"; // Consistent background for contained images

                                                        return (
                                                            <div className={`relative w-full ${containerAspect} ${containerBg} overflow-hidden transition-all duration-500`}>
                                                                {coverImage && isMediaObject(coverImage) ? (
                                                                    <Image
                                                                        src={coverImage.url || ""}
                                                                        alt={coverImage.alt || issue.title}
                                                                        fill
                                                                        priority={index < 4}
                                                                        loading={index < 4 ? "eager" : "lazy"}
                                                                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                                        className={`${imageFit} transition-transform duration-700 ease-in-out group-hover:scale-110`}
                                                                    />
                                                                ) : (
                                                                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/20 to-kapita-2/20">
                                                                        <span className="text-kapita-1 font-medium text-sm">Magazine Cover</span>
                                                                    </div>
                                                                )}
                                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                                                            </div>
                                                        );
                                                    })()}

                                                    <div className="absolute top-[calc(100%/1.5)] group-hover:top-full transition-all duration-300 pointer-events-none z-10 w-full">
                                                        {/* This spacer helps keep the bottom bar positioned correctly when aspect ratio changes if needed, 
                                                            but since we use absolute positioning for the bar below, we'll keep it simple. */}
                                                    </div>

                                                    <div className="relative">
                                                        <div className="bg-kapita-1 text-white py-2 px-4 shadow-lg flex justify-between items-center group-hover:bg-kapita-1/90 transition-colors duration-300">
                                                            <span className="font-bold flex items-center text-sm md:text-base">
                                                                <svg className="w-4 h-4 mr-1 md:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                                </svg>
                                                                {issue.issueNumber}
                                                            </span>
                                                            <span className="text-xs uppercase tracking-wider font-semibold opacity-90">
                                                                {new Date(issue.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="p-6 flex flex-col flex-grow">
                                                        <h3 className={`text-lg md:text-xl font-bold mb-3 group-hover:text-kapita-1 transition-colors duration-300 break-words line-clamp-2 ${getDirectionClasses(titleDirection)}`} dir={titleDirection}>
                                                            {highlightedTitle}
                                                        </h3>
                                                        <div className="h-1 w-12 bg-kapita-1 mb-4 group-hover:w-full transition-all duration-500 ease-in-out"></div>
                                                        <p className={`text-sm md:text-base text-gray-600 mb-6 flex-grow leading-relaxed line-clamp-3 ${getDirectionClasses(descriptionDirection)}`} dir={descriptionDirection}>
                                                            {highlightedDesc}
                                                        </p>
                                                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                                            <span className="text-xs font-bold text-kapita-1 uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-300 flex items-center">
                                                                Read Issue
                                                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                                </svg>
                                                            </span>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            );
                        }
                        return (
                            <div className="text-center py-20">
                                <h3 className="text-2xl text-gray-400 font-medium">No issues found matching your criteria</h3>
                            </div>
                        );
                    })()}

                    {paginationData.totalPages > 1 && (
                        <div className="mt-16">
                            {(() => {
                                const limit = paginationData.limit || 8;
                                const startItem = paginationData.totalDocs > 0 ? (currentPage - 1) * limit + 1 : 0;
                                const endItem = Math.min(currentPage * limit, paginationData.totalDocs);
                                return (
                                    <BusinessLandscapePagination
                                        currentPage={currentPage}
                                        totalPages={paginationData.totalPages}
                                        onPageChange={handlePageChange}
                                        hasNextPage={paginationData.hasNextPage}
                                        hasPrevPage={paginationData.hasPrevPage}
                                        totalDocs={paginationData.totalDocs}
                                        startItem={startItem}
                                        endItem={endItem}
                                        isLoading={isFetching}
                                        onPrefetchPage={prefetchPage}
                                    />
                                );
                            })()}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
