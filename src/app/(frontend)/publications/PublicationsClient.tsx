"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import type { ResearchArticle } from "@/types";
import { getPublicationsPaginated } from "@/services/publications";
import Pagination from "@/components/Pagination";
import type { Media } from "@/payload-types";
import { getTextDirection } from "@/utils/textDirection";

// Type guard for Media objects
const isMediaObject = (thumbnail: unknown): thumbnail is Media => {
    return (
        typeof thumbnail !== "string" &&
        thumbnail !== null &&
        typeof thumbnail === "object"
    );
};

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

interface PublicationsClientProps {
    initialData: {
        docs: ResearchArticle[];
        totalDocs: number;
        totalPages: number;
        page: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

export default function PublicationsClient({ initialData }: PublicationsClientProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
    const [publications, setPublications] = useState<ResearchArticle[]>(initialData.docs);
    const [currentPage, setCurrentPage] = useState(initialData.page);
    const [totalPages, setTotalPages] = useState(initialData.totalPages);
    const [totalDocs, setTotalDocs] = useState(initialData.totalDocs);
    const [hasNextPage, setHasNextPage] = useState(initialData.hasNextPage);
    const [hasPrevPage, setHasPrevPage] = useState(initialData.hasPrevPage);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    const ITEMS_PER_PAGE = 9;

    const fetchPublications = async (
        page: number = 1,
        search?: string,
        sectors?: string[]
    ) => {
        try {
            setIsPageLoading(true);
            const data = await getPublicationsPaginated(
                page,
                ITEMS_PER_PAGE,
                search,
                sectors
            );

            setPublications(data.docs);
            setTotalPages(data.totalPages);
            setTotalDocs(data.totalDocs);
            setHasNextPage(data.hasNextPage);
            setHasPrevPage(data.hasPrevPage);
            setCurrentPage(data.page);
        } catch (error) {
            console.error("Error:", error);
        } finally {
            setIsPageLoading(false);
        }
    };

    // Refetch when search term or sectors change
    useEffect(() => {
        // ONLY run if this is NOT the first load and we actually have a search term or sector
        if (isInitialLoad) {
            setIsInitialLoad(false);
            return;
        }

        // Only fetch if filters are actually active
        if (!searchTerm && selectedSectors.length === 0) return;

        const timeoutId = setTimeout(() => {
            fetchPublications(1, searchTerm || undefined, selectedSectors.length > 0 ? selectedSectors : undefined);
            setCurrentPage(1);
        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchTerm, selectedSectors, isInitialLoad]);

    const toggleSector = (sector: string) => {
        if (selectedSectors.includes(sector)) {
            setSelectedSectors(selectedSectors.filter((s) => s !== sector));
        } else {
            setSelectedSectors([...selectedSectors, sector]);
        }
    };

    const handlePageChange = (page: number) => {
        const sectors = selectedSectors.length > 0 ? selectedSectors : undefined;
        fetchPublications(page, searchTerm || undefined, sectors);

        document.getElementById("publications-grid")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const startItem = totalDocs > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0;
    const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalDocs);

    return (
        <>
            {/* Filter Section */}
            <section className="py-10 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-4">
                        <div className="w-full md:w-1/3">
                            <label
                                htmlFor="search"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Search publications
                            </label>
                            <input
                                type="text"
                                id="search"
                                placeholder="Search by keyword..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-kapita-3 focus:border-transparent shadow-sm"
                            />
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
                                                ? "bg-kapita-3 text-white"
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

                    <div className="text-gray-600">
                        {totalDocs} {totalDocs === 1 ? "publication" : "publications"} found
                    </div>
                </div>
            </section>

            {/* Publications Grid */}
            <section className="py-10" id="publications-grid">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    {isPageLoading ? (
                        <div className="flex justify-center items-center py-20">
                            <div className="flex flex-col items-center space-y-4">
                                <div className="w-12 h-12 border-4 border-kapita-3 border-t-transparent rounded-full animate-spin" />
                                <p className="text-gray-600">Loading publications...</p>
                            </div>
                        </div>
                    ) : publications.length === 0 ? (
                        <div className="text-center py-10">
                            <h3 className="text-xl text-gray-600">No publications found</h3>
                            {(searchTerm || selectedSectors.length > 0) && (
                                <p className="text-gray-500 mt-2">
                                    Try adjusting your search criteria or clearing filters.
                                </p>
                            )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {publications.map((item, index) => {
                                const titleDirection = getTextDirection(item.title);
                                const descriptionDirection = getTextDirection(item.description);
                                const priceBadge =
                                    item.badge === "free" || item.badge === "for sale"
                                        ? item.badge
                                        : null;

                                return (
                                    <Link
                                        key={item.id}
                                        href={`/publications/${item.slug}`}
                                        prefetch={true}
                                        className="group relative flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                                    >
                                        {item.category && (
                                            <div className="absolute top-4 left-4 z-20">
                                                <span className="inline-flex items-center px-3 py-1 bg-kapita-3 text-white text-xs font-semibold capitalize tracking-wider">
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

                                        {priceBadge && (
                                            <div className="absolute top-4 right-4 z-20">
                                                <span className="inline-flex items-center px-3 py-1 bg-kapita-3 text-white text-xs font-semibold capitalize tracking-wider">
                                                    {priceBadge}
                                                </span>
                                            </div>
                                        )}

                                        {/* Image Container with Dynamic Aspect Ratio */}
                                        {(() => {
                                            const thumbnail = item.thumbnail;
                                            // Robust metadata check for dimensions
                                            const width = isMediaObject(thumbnail) ? thumbnail.width : 0;
                                            const height = isMediaObject(thumbnail) ? thumbnail.height : 0;
                                            const isLandscape = width && height ? width > height : false;

                                            // Inline style for aspectRatio is more reliable for dynamic ratios in some environments
                                            const aspectRatio = isLandscape ? "4 / 3" : "2 / 3";
                                            const imageFit = isLandscape ? "object-contain bg-gray-50/50" : "object-cover";

                                            return (
                                                <div
                                                    className="relative w-full bg-gray-200 overflow-hidden transition-all duration-500"
                                                    style={{ aspectRatio }}
                                                    data-test-ratio={aspectRatio}
                                                >
                                                    {isMediaObject(thumbnail) && thumbnail.url ? (
                                                        <Image
                                                            src={thumbnail.url}
                                                            alt={item.title}
                                                            fill
                                                            priority={index < 2}
                                                            loading={index < 2 ? "eager" : "lazy"}
                                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                            className={`${imageFit} transition-transform duration-700 ease-in-out group-hover:scale-110`}
                                                        />
                                                    ) : (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-1/20 to-kapita-2/20">
                                                            <span className="text-kapita-1 font-medium">Publication Image</span>
                                                        </div>
                                                    )}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                                                </div>
                                            );
                                        })()}

                                        <div className="p-6 flex-grow">
                                            <h3
                                                className="text-xl font-bold mb-3 group-hover:text-kapita-3 transition-colors duration-300"
                                                dir={titleDirection}
                                                style={{
                                                    textAlign:
                                                        titleDirection === "rtl" ? "right" : "left",
                                                }}
                                            >
                                                {item.title}
                                            </h3>
                                            <p
                                                className="text-gray-600 mb-4 line-clamp-3"
                                                dir={descriptionDirection}
                                                style={{
                                                    textAlign:
                                                        descriptionDirection === "rtl" ? "right" : "left",
                                                }}
                                            >
                                                {item.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {item.tags?.map((tag) => (
                                                    <span
                                                        key={tag.id}
                                                        className="text-xs px-2 py-1 bg-gray-100 text-gray-700"
                                                    >
                                                        #{tag.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="p-6 pt-0">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-500">
                                                    {new Date(item.publishedAt).toLocaleDateString(
                                                        "en-US",
                                                        {
                                                            month: "long",
                                                            year: "numeric",
                                                        }
                                                    )}
                                                </span>
                                                <span className="text-kapita-3 font-medium group-hover:underline">
                                                    Read More
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {totalPages > 1 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                            hasNextPage={hasNextPage}
                            hasPrevPage={hasPrevPage}
                            totalDocs={totalDocs}
                            startItem={startItem}
                            endItem={endItem}
                            isLoading={isPageLoading}
                        />
                    )}
                </div>
            </section>
        </>
    );
}
