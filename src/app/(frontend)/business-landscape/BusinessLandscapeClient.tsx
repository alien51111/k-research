"use client";

import { useState, useEffect, useRef, useTransition, memo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { type BusinessLandscapeIssuesPaginatedResponse } from "@/services/businessLandscape";
import type { BusinessLandscapeIssue } from "@/payload-types";
import { isMediaObject } from "@/utils/payload";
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

// ── Memoized Card Component ──
interface IssueCardProps {
    issue: BusinessLandscapeIssue;
    index: number;
    searchQuery: string;
    truncateText: (text: string, maxLength?: number) => string;
    getHighlighted: (text: string, query: string) => React.ReactNode;
}

const IssueCard = memo(function IssueCard({ issue, index, searchQuery, truncateText, getHighlighted }: IssueCardProps) {
    const titleDirection = getTextDirection(issue.title);
    const descriptionDirection = getTextDirection(issue.description);
    const highlightedTitle = searchQuery ? getHighlighted(issue.title || "", searchQuery) : issue.title;
    const highlightedDesc = searchQuery ? getHighlighted(truncateText(issue.description || ""), searchQuery) : truncateText(issue.description || "");

    const coverImage = issue.coverImage;
    const isLandscape = coverImage && isMediaObject(coverImage) && coverImage.width && coverImage.height
        ? coverImage.width > coverImage.height
        : false;

    return (
        <motion.div variants={fadeInUp} initial="initial" animate="animate" transition={{ duration: 0.15 }}>
            <Link
                href={`/business-landscape/${issue.slug}`}
                prefetch={true}
                className="group relative h-full flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
                <div className="relative w-full aspect-[2/3] bg-gray-200 overflow-hidden group transition-all duration-500">
                    {coverImage && isMediaObject(coverImage) ? (
                        <>
                            {/* Blurred background layer for landscape images */}
                            {isLandscape && (
                                <div className="absolute inset-0 overflow-hidden">
                                    <Image
                                        src={coverImage.url || ""}
                                        alt=""
                                        fill
                                        className="object-cover blur-xl scale-110 opacity-50"
                                        aria-hidden="true"
                                    />
                                </div>
                            )}
                            {/* Main image */}
                            <Image
                                src={coverImage.url || ""}
                                alt={coverImage.alt || issue.title}
                                fill
                                priority={index < 4}
                                loading={index < 4 ? "eager" : "lazy"}
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                className={`${isLandscape ? "object-contain z-10" : "object-cover"} transition-transform duration-700 ease-in-out group-hover:scale-105`}
                            />
                        </>
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/5 to-kapita-2/5">
                            <span className="text-kapita-1/40 font-bold text-lg uppercase tracking-widest">No Cover</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-20" />
                </div>

                <div className="absolute top-[calc(100%/1.5)] group-hover:top-full transition-all duration-300 pointer-events-none z-10 w-full" />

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
                    <div className="h-1 w-12 bg-kapita-1 mb-4 group-hover:w-full transition-all duration-500 ease-in-out" />
                    <p className={`text-sm md:text-base text-gray-600 mb-6 flex-grow leading-relaxed line-clamp-3 ${getDirectionClasses(descriptionDirection)}`} dir={descriptionDirection}>
                        {highlightedDesc}
                    </p>

                    {issue.tags && issue.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                            {issue.tags.slice(0, 2).map((tag, i) => {
                                const tagName = typeof tag === "object" && tag?.name ? tag.name : "";
                                if (!tagName) return null;
                                return (
                                    <span key={i} className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded font-medium">
                                        #{tagName}
                                    </span>
                                );
                            })}
                            {issue.tags.length > 2 && (
                                <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded font-medium">
                                    +{issue.tags.length - 2} more
                                </span>
                            )}
                        </div>
                    )}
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
});

export default function BusinessLandscapeClient({ initialData }: BusinessLandscapeClientProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    // ── Single Source of Truth ──
    // Data comes from server props (initialData), which refreshes on every
    // server render triggered by URL changes via router.push.
    const issues = initialData.docs;
    const paginationData = initialData;
    const currentPage = initialData.page;

    // ── Local UI State (only for controlled inputs) ──
    const [inputTerm, setInputTerm] = useState(searchParams.get("search") || "");
    const [suggestions, _setSuggestions] = useState<BusinessLandscapeIssue[]>([]);
    const [suggestionsOpen, setSuggestionsOpen] = useState(false);
    const inputWrapperRef = useRef<HTMLDivElement | null>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Sync input field when URL search param changes (e.g. back/forward)
    useEffect(() => {
        const urlSearch = searchParams.get("search") || "";
        setInputTerm(urlSearch);
    }, [searchParams]);

    // ── URL Update Helper ──
    const updateUrl = (updates: Record<string, string | string[] | null>) => {
        const params = new URLSearchParams(searchParams.toString());

        Object.entries(updates).forEach(([key, value]) => {
            if (value === null) {
                params.delete(key);
            } else if (Array.isArray(value)) {
                params.delete(key);
                value.forEach((v) => params.append(key, v));
            } else {
                params.set(key, value);
            }
        });

        // Reset to page 1 on any filter change (unless page is explicitly set)
        if (!updates.page) {
            params.set("page", "1");
        }

        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`, { scroll: false });
        });
    };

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

    // Prefetch next/prev pages via Next.js router
    const prefetchPage = (page: number) => {
        if (page < 1 || page > paginationData.totalPages) return;
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());
        router.prefetch(`${pathname}?${params.toString()}`);
    };

    // Close suggestions on outside click
    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (inputWrapperRef.current && !inputWrapperRef.current.contains(e.target as Node)) {
                setSuggestionsOpen(false);
            }
        }
        document.addEventListener("mousedown", onDocClick);
        return () => document.removeEventListener("mousedown", onDocClick);
    }, []);

    // ── Handlers ──
    const toggleSector = (sector: string) => {
        const activeSectors = searchParams.getAll("sectors");
        const newSectors = activeSectors.includes(sector)
            ? activeSectors.filter((s) => s !== sector)
            : [...activeSectors, sector];
        updateUrl({ sectors: newSectors });
    };

    const handleInputChange = (value: string) => {
        setInputTerm(value);
        setSuggestionsOpen(value.trim() !== "");

        // Debounced URL update for search
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            updateUrl({ search: value.trim() || null });
        }, 400);
    };

    const applySuggestion = (value: string) => {
        setInputTerm(value);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        updateUrl({ search: value });
        setSuggestionsOpen(false);
    };

    const handlePageChange = (page: number) => {
        if (page === currentPage) return;

        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());

        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`, { scroll: true });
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
                                                if (debounceRef.current) clearTimeout(debounceRef.current);
                                                updateUrl({ search: inputTerm.trim() || null });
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
                                    {SECTORS.map((sector) => {
                                        const activeSectors = searchParams.getAll("sectors");
                                        const isActive = activeSectors.includes(sector);
                                        return (
                                            <button
                                                key={sector}
                                                onClick={() => toggleSector(sector)}
                                                className={`px-3 py-1 text-sm transition shadow-sm ${isActive
                                                    ? "bg-kapita-1 text-white"
                                                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                                                    }`}
                                            >
                                                {sector}
                                            </button>
                                        );
                                    })}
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
                                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 transition-all duration-200 ${isPending ? "opacity-40 pointer-events-none grayscale" : "opacity-100"}`}>
                                    {issues.map((issue, index) => {
                                        const currentSearch = searchParams.get("search") || "";
                                        const showHighlight = currentSearch.trim().length > 0;

                                        return (
                                            <IssueCard
                                                key={issue.id}
                                                issue={issue}
                                                index={index}
                                                searchQuery={showHighlight ? currentSearch : ""}
                                                truncateText={truncateText}
                                                getHighlighted={getHighlighted}
                                            />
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
                                const page = paginationData.page || 1;
                                const startItem = paginationData.totalDocs > 0 ? (page - 1) * limit + 1 : 0;
                                const endItem = Math.min(page * limit, paginationData.totalDocs);
                                return (
                                    <BusinessLandscapePagination
                                        currentPage={paginationData.page || 1}
                                        totalPages={paginationData.totalPages}
                                        onPageChange={handlePageChange}
                                        hasNextPage={paginationData.hasNextPage}
                                        hasPrevPage={paginationData.hasPrevPage}
                                        totalDocs={paginationData.totalDocs}
                                        startItem={startItem}
                                        endItem={endItem}
                                        isLoading={isPending}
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
