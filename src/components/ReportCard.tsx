"use client";

import Link from "next/link";
import Image from "next/image";
import type { Publication } from "@/payload-types";

interface ReportCardProps {
  report: Publication;
}

export default function ReportCard({ report }: ReportCardProps) {
  // Format date
  const date = new Date(report.publishedAt);
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Get thumbnail URL
  const thumbnailUrl =
    typeof report.thumbnail === "string"
      ? report.thumbnail
      : report.thumbnail?.url || "";

  // Get tags
  const tags = (Array.isArray(report.tags) ? report.tags : [])
    .map((tag) => (typeof tag === "string" ? tag : tag.name))
    .filter(Boolean);

  return (
    <Link
      href={`/reports/${report.slug}`}
      className="group relative flex flex-col overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
    >
      {/* Category Tag */}
      <div className="absolute top-4 left-4 z-20">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-kapita-4 text-white text-xs font-semibold uppercase tracking-wider">
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
              clipRule="evenodd"
            />
          </svg>
          Report
        </span>
      </div>

      {/* View Button */}
      <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="inline-flex items-center bg-white/90 backdrop-blur-sm text-kapita-4 text-xs py-1 px-3 rounded-full shadow-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
          View
        </span>
      </div>

      {/* Image Section */}
      <div className="relative aspect-[16/9] overflow-hidden">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={report.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-kapita-4/20 to-kapita-3/20">
            <span className="text-kapita-4 font-medium">Report Cover</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
      </div>

      {/* Content Section */}
      <div className="flex-grow flex flex-col p-6">
        <div className="mb-2">
          <span className="text-sm text-gray-500 flex items-center">
            <svg
              className="w-4 h-4 mr-1 text-kapita-4"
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
            {formattedDate}
          </span>
        </div>

        <h3 className="text-xl font-bold mb-3 group-hover:text-kapita-4 transition-colors duration-300">
          {report.title}
        </h3>

        <div className="h-px w-full bg-gradient-to-r from-kapita-4 via-kapita-3 to-transparent mb-3"></div>

        <p className="text-gray-600 mb-4 flex-grow line-clamp-3">
          {report.description}
        </p>

        {/* Tags Section */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center text-xs px-2.5 py-1  bg-gray-50 text-gray-700 ring-1 ring-gray-200 hover:bg-kapita-4/10 hover:text-kapita-4 hover:ring-kapita-4 transition-colors duration-200"
              >
                <svg
                  className="w-3 h-3 mr-1 text-kapita-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.243 3.03a1 1 0 01.727 1.213L9.53 6h2.94l.56-2.243a1 1 0 111.94.486L14.53 6H17a1 1 0 110 2h-2.97l-1 4H15a1 1 0 110 2h-2.47l-.56 2.242a1 1 0 11-1.94-.485L10.47 14H7.53l-.56 2.242a1 1 0 11-1.94-.485L5.47 14H3a1 1 0 110-2h2.97l1-4H5a1 1 0 110-2h2.47l.56-2.243a1 1 0 011.213-.727zM9.03 8l-1 4h2.938l1-4H9.031z"
                    clipRule="evenodd"
                  />
                </svg>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* View Report Button */}
        <div className="mt-auto pt-3 border-t border-gray-100">
          <div className="flex justify-end">
            <span className="inline-flex items-center text-kapita-4 font-medium group-hover:translate-x-1 transition-transform duration-300">
              View Report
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
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
