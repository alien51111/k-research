"use client";

import { useState, useCallback } from "react";
import { hasValidStoredEmail } from "@/utils/emailStorage";

/**
 * 🎯 PDF ACCESS HOOK
 *
 * This custom hook manages PDF access functionality and modal state.
 *
 * Features:
 * 1. 📝 Modal state management for PDF access
 * 2. 🎯 Easy integration with PDF download buttons
 * 3. 📊 PDF information tracking and validation
 * 4. 🔧 Reusable logic across multiple components
 * 5. ✅ Type-safe PDF source validation
 * 6. 🎨 Consistent UX across all pages
 *
 * How to use:
 * 1. Call usePdfAccess() in your component
 * 2. Use openPdfAccess() to trigger the modal
 * 3. Render the PdfAccessModal with the provided props
 * 4. The hook handles all state management automatically
 */

interface PdfAccessData {
  pdfTitle: string;
  pdfId: string;
  pdfSource:
    | "publication"
    | "business-landscape-issue"
    | "business-landscape-article";
  pdfUrl: string;
  parentDocumentId?: string; // ID of the parent document (publication/article/issue)
  referrerPage?: string;
}

interface UsePdfAccessReturn {
  isModalOpen: boolean;
  pdfData: PdfAccessData | null;
  openPdfAccess: (data: PdfAccessData) => void;
  closePdfAccess: () => void;
  handlePdfClick: (data: PdfAccessData) => (e: React.MouseEvent) => void;
  hasStoredEmail: boolean;
}

export function usePdfAccess(): UsePdfAccessReturn {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pdfData, setPdfData] = useState<PdfAccessData | null>(null);

  const openPdfAccess = useCallback((data: PdfAccessData) => {
    // Validate PDF data before opening modal
    if (!data.pdfTitle || !data.pdfId || !data.pdfSource || !data.pdfUrl) {
      console.error("Invalid PDF data provided:", data);
      return;
    }

    // Validate PDF source
    const validSources = [
      "publication",
      "business-landscape-issue",
      "business-landscape-article",
    ];
    if (!validSources.includes(data.pdfSource)) {
      console.error("Invalid PDF source:", data.pdfSource);
      return;
    }

    setPdfData({
      ...data,
      referrerPage:
        data.referrerPage ||
        (typeof window !== "undefined" ? window.location.href : ""),
    });
    setIsModalOpen(true);
  }, []);

  const closePdfAccess = useCallback(() => {
    setIsModalOpen(false);
    // Clear data after a short delay to allow for exit animations
    setTimeout(() => {
      setPdfData(null);
    }, 300);
  }, []);

  const handlePdfClick = useCallback(
    (data: PdfAccessData) => {
      return (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        openPdfAccess(data);
      };
    },
    [openPdfAccess]
  );

  return {
    isModalOpen,
    pdfData,
    openPdfAccess,
    closePdfAccess,
    handlePdfClick,
    hasStoredEmail: hasValidStoredEmail(),
  };
}

/**
 * Helper function to extract PDF data from document objects
 * This makes it easier to convert document/attachment objects to PdfAccessData
 */
export function createPdfAccessData(
  document: {
    id: string;
    title?: string;
    filename?: string;
    url?: string;
  },
  source:
    | "publication"
    | "business-landscape-issue"
    | "business-landscape-article",
  parentDocumentId?: string, // ID of the parent document (publication/article/issue)
  referrerPage?: string
): PdfAccessData {
  return {
    pdfTitle: document.title || document.filename || `Document ${document.id}`,
    pdfId: document.id,
    pdfSource: source,
    pdfUrl: document.url || "",
    parentDocumentId,
    referrerPage,
  };
}
