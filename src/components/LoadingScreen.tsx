"use client";

import React from "react";

interface LoadingScreenProps {
  loadingText?: string;
}

// Static SVG loader to avoid Iconify API calls (improves LCP)
const SpinnerSvg = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="animate-spin text-kapita-1"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export default function LoadingScreen({
  loadingText = "Loading...",
}: LoadingScreenProps) {
  return (
    <section className="relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
      <SpinnerSvg />
      <p className="text-kapita-1">{loadingText}</p>
    </section>
  );
}
