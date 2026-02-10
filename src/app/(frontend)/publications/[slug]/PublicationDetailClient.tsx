"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import type { Publication, Document, Media, Tag } from "@/payload-types";
import { RichText } from "@/components/RichText";
import { getTextDirection } from "@/utils/textDirection";
import PdfAccessModal from "@/components/PdfAccessModal";
import { usePdfAccess, createPdfAccessData } from "@/hooks/usePdfAccess";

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

interface PublicationDetailClientProps {
    publication: Publication;
    relatedPublications: Publication[];
}

export default function PublicationDetailClient({
    publication,
    relatedPublications,
}: PublicationDetailClientProps) {
    const router = useRouter();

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
        const lastSpaceIndex = text.lastIndexOf(" ", maxLength);
        const cutIndex =
            lastSpaceIndex > maxLength * 0.7 ? lastSpaceIndex : maxLength;
        return text.substring(0, cutIndex).trim() + "...";
    };

    // Extract tags from research data
    const tags = publication.tags
        ? publication.tags.map((tag: string | Tag) => (typeof tag === "string" ? tag : tag.name))
        : [];

    // Get author name dynamically
    const authorName = publication.author?.name || "Kapita Research Team";

    // Format the date
    const formattedDate = new Date(publication.publishedAt).toLocaleDateString(
        "en-US",
        {
            year: "numeric",
            month: "long",
            day: "numeric",
        }
    );

    // Handle attachments
    const attachments = publication.attachments
        ? (publication.attachments as (string | Document)[]).filter(
            (attachment: string | Document): attachment is Document => typeof attachment !== "string"
        )
        : [];

    // Determine text direction for content only
    const titleDirection = getTextDirection(publication.title);

    return (
        <>
            {/* Hero Section - Responsive 2-column layout with dynamic cover image */}
            <section className="mt-16 md:mt-20 py-12">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-20 items-center">
                        {/* Right Column (mobile first): Cover image */}
                        <div className="order-1 lg:order-2 lg:col-span-2">
                            <div className="relative w-full">
                                {(() => {
                                    const thumbnail = publication.thumbnail;
                                    const isLandscape = isMediaObject(thumbnail) && thumbnail.width && thumbnail.height
                                        ? thumbnail.width > thumbnail.height
                                        : false;

                                    const containerAspect = isLandscape ? "aspect-[4/3]" : "aspect-[2/3]";
                                    const imageFit = isLandscape ? "object-contain bg-gray-50/50" : "object-cover";

                                    return (
                                        <div className={`relative w-full ${containerAspect} overflow-hidden rounded-2xl shadow-lg transition-all duration-500`}>
                                            {isMediaObject(thumbnail) && thumbnail.url ? (
                                                <Image
                                                    src={thumbnail.url}
                                                    alt={thumbnail.alt || publication.title}
                                                    fill
                                                    priority
                                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                                    className={`${imageFit} transition-transform duration-300 ease-out hover:scale-105`}
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-kapita-1/15 via-kapita-2/15 to-kapita-3/15 flex items-center justify-center">
                                                    <span className="text-gray-600">No Cover added</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })()}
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
                                    className="flex items-center gap-3 mb-6"
                                    variants={fadeInUp}
                                >
                                    <div className="inline-flex items-center px-4 py-2 bg-kapita-1/10 text-kapita-1">
                                        <span className="font-medium">Publication</span>
                                        <span className="mx-2">•</span>
                                        <span>{formattedDate}</span>
                                    </div>
                                    {publication.badge && (
                                        <div className={`inline-flex items-center px-4 py-2 font-bold uppercase tracking-wider text-xs ${publication.badge === 'free'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {publication.badge}
                                        </div>
                                    )}
                                </motion.div>

                                <motion.h1
                                    className="text-4xl md:text-5xl font-bold mb-4 leading-tight w-full text-gray-900"
                                    variants={fadeInUp}
                                    dir={titleDirection}
                                    style={{
                                        textAlign: titleDirection === "rtl" ? "right" : "left",
                                    }}
                                >
                                    {publication.title}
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
                                    {publication.description}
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
                                    {publication.description}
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
                                {publication.body ? (
                                    <RichText data={publication.body} className="text-gray-700" />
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
                                                {attachments.map((attachment: Document, index: number) => (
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
                                                                publication.id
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
                                                        <span className="flex-1 text-left min-w-0 block">
                                                            <span className="font-medium break-words block">
                                                                {attachment.title ||
                                                                    attachment.filename ||
                                                                    `Document ${index + 1}`}
                                                            </span>
                                                            {attachment.description && (
                                                                <span className="text-sm opacity-80 break-words block">
                                                                    {attachment.description}
                                                                </span>
                                                            )}
                                                            <span className="text-xs opacity-70 block">
                                                                PDF •{" "}
                                                                {attachment.filesize
                                                                    ? Math.round(attachment.filesize / 1024) +
                                                                    " KB"
                                                                    : "Unknown size"}
                                                            </span>
                                                        </span>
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
                                        {publication.category && (
                                            <div className="flex items-start justify-between">
                                                <span className="text-gray-600 font-medium">Category:</span>
                                                <span className="font-medium text-right">
                                                    {typeof publication.category === "string"
                                                        ? publication.category
                                                        : publication.category.name}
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

                                {/* Metadata Section (DOI/Citation) */}
                                {(publication.metadata?.doi || publication.metadata?.citation) && (
                                    <div className="border-t border-gray-200 pt-6 mb-6">
                                        <h4 className="font-bold text-lg mb-4 text-kapita-1">Academic Metadata</h4>
                                        <div className="space-y-4">
                                            {publication.metadata?.doi && (
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter mb-1">DOI</span>
                                                    <a
                                                        href={`https://doi.org/${publication.metadata.doi}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm font-medium text-kapita-1 hover:underline break-all"
                                                    >
                                                        {publication.metadata.doi}
                                                    </a>
                                                </div>
                                            )}
                                            {publication.metadata?.citation && (
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter mb-1">Suggested Citation</span>
                                                    <div className="text-sm text-gray-600 italic bg-gray-50 p-3 border-l-2 border-gray-200">
                                                        {publication.metadata.citation}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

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
            {relatedPublications.length > 0 && (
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
                            {relatedPublications.map((item, index) => {
                                // Determine text direction for content only
                                const itemTitleDirection = getTextDirection(item.title);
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
                                            {/* Image */}
                                            {(() => {
                                                const isLandscape = item.thumbnail && typeof item.thumbnail === "object" && item.thumbnail.width && item.thumbnail.height
                                                    ? item.thumbnail.width > item.thumbnail.height
                                                    : false;

                                                const containerAspect = isLandscape ? "aspect-[4/3]" : "aspect-[2/3]";
                                                const imageFit = isLandscape ? "object-contain bg-gray-50/50" : "object-cover";

                                                return (
                                                    <div className={`relative w-full ${containerAspect} overflow-hidden transition-all duration-500`}>
                                                        {item.thumbnail &&
                                                            typeof item.thumbnail === "object" &&
                                                            item.thumbnail.url ? (
                                                            <Image
                                                                src={item.thumbnail.url}
                                                                alt={item.thumbnail.alt || item.title}
                                                                fill
                                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                                className={`${imageFit} group-hover:scale-105 transition-transform duration-500`}
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full bg-gradient-to-br from-kapita-1/15 via-kapita-2/15 to-kapita-3/15 flex items-center justify-center">
                                                                <span className="text-gray-400">No image</span>
                                                            </div>
                                                        )}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                    </div>
                                                );
                                            })()}

                                            {/* Content */}
                                            <div className="p-6 flex-1 flex flex-col">
                                                <h3
                                                    className="text-lg font-bold mb-2 text-gray-900 group-hover:text-kapita-1 transition-colors line-clamp-2"
                                                    dir={itemTitleDirection}
                                                    style={{
                                                        textAlign:
                                                            itemTitleDirection === "rtl" ? "right" : "left",
                                                    }}
                                                >
                                                    {item.title}
                                                </h3>
                                                <p
                                                    className="text-gray-600 text-sm line-clamp-3 flex-1"
                                                    dir={descriptionDirection}
                                                    style={{
                                                        textAlign:
                                                            descriptionDirection === "rtl" ? "right" : "left",
                                                    }}
                                                >
                                                    {truncateText(item.description, 120)}
                                                </p>
                                                <div className="mt-4 pt-4 border-t border-gray-100">
                                                    <span className="text-kapita-1 font-medium text-sm group-hover:underline">
                                                        Read More →
                                                    </span>
                                                </div>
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
                    pdfData={pdfData}
                />
            )}
        </>
    );
}
