"use server";

import { getPayload } from "payload";
import config from "../../payload.config";
import type { PdfAccess } from "@/payload-types";

/**
 * 📄 PDF ACCESS SERVER ACTION
 *
 * This server action handles PDF access requests with email gating and bot protection.
 * Using server actions provides direct access to Payload and avoids API routing conflicts.
 *
 * Features:
 * 1. 📧 Email validation and sanitization
 * 2. 🤖 Bot protection using honeypot field detection
 * 3. 📊 Direct Payload Local API integration
 * 4. ✅ Proper error handling and user feedback
 * 5. 📋 PDF tracking and analytics
 * 6. 🔒 Access control validation
 *
 * How bot protection works:
 * - If honeypot field has content, submission is flagged as spam
 * - Server-side validation ensures submission integrity
 * - Automatic tracking of IP and user agent for analytics
 */

interface PdfAccessRequestResult {
  success: boolean;
  message: string;
  pdfUrl?: string;
  id?: string;
  error?: string;
}

interface PdfAccessFormData {
  email: string;
  pdfTitle: string;
  pdfId: string;
  pdfSource:
    | "publication"
    | "business-landscape-issue"
    | "business-landscape-article";
  pdfUrl: string;
  parentDocumentId?: string;
  referrerPage?: string;
  botField?: string;
}

export async function requestPdfAccess(
  formData: PdfAccessFormData
): Promise<PdfAccessRequestResult> {
  try {
    const {
      email,
      pdfTitle,
      pdfId,
      pdfSource,
      pdfUrl,
      referrerPage,
      botField = "",
    } = formData;

    // 🔐 SERVER-SIDE VALIDATION
    const validationErrors: string[] = [];

    // Email validation
    if (!email || typeof email !== "string") {
      validationErrors.push("Email address is required");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        validationErrors.push("Please enter a valid email address");
      }
    }

    // PDF information validation
    if (!pdfTitle || !pdfId || !pdfSource || !pdfUrl) {
      validationErrors.push(
        "Document information is missing. Please try again"
      );
    }

    // Valid PDF source validation
    const validSources = [
      "publication",
      "business-landscape-issue",
      "business-landscape-article",
    ];
    if (!validSources.includes(pdfSource)) {
      validationErrors.push(
        "Invalid document source. Please refresh and try again"
      );
    }

    if (validationErrors.length > 0) {
      return {
        success: false,
        message: validationErrors[0],
        error: validationErrors.join(", "),
      };
    }

    // 🤖 Bot Protection: Check honeypot field
    if (botField && botField.trim() !== "") {
      return {
        success: false,
        message:
          "Request blocked. Please try again or contact support if this persists",
        error: "BOT_DETECTED",
      };
    }

    // Get Payload instance
    const payload = await getPayload({ config });

    // Create PDF access record using Payload Local API
    type PdfAccessData = {
      email: string;
      pdfTitle: string;
      pdfId: string;
      pdfSource:
        | "publication"
        | "business-landscape-issue"
        | "business-landscape-article";
      pdfUrl: string;
      referrerPage?: string;
      botField: string;
      isValidSubmission: boolean;
      accessGranted: boolean;
    };

    const pdfAccessData: PdfAccessData = {
      email: email.toLowerCase().trim(),
      pdfTitle,
      pdfId,
      pdfSource,
      pdfUrl,
      referrerPage: referrerPage || "",
      botField: botField || "",
      isValidSubmission: true,
      accessGranted: true,
    };

    // Prepare data for submission with optional sourceDocument relationship
    const submissionData = {
      ...pdfAccessData,
      ...(formData.parentDocumentId &&
        formData.parentDocumentId.trim() !== "" && {
          sourceDocument: {
            relationTo:
              pdfSource === "publication"
                ? ("publications" as const)
                : pdfSource === "business-landscape-issue"
                ? ("business_landscape_issues" as const)
                : ("business_landscape_articles" as const),
            value: formData.parentDocumentId,
          },
        }),
    };

    try {
      const result = (await payload.create({
        collection: "pdf-access",
        data: submissionData,
        // Skip access control for public submissions
        overrideAccess: true,
      })) as PdfAccess;

      return {
        success: true,
        message: "Access granted! Your download will start shortly",
        pdfUrl: pdfUrl,
        id: result.id as string,
      };
    } catch (error: unknown) {
      console.error("💥 PDF access request error:", error);

      const errorObj = error as {
        message?: string;
        code?: number;
        name?: string;
        details?: unknown;
      };

      // Handle validation errors
      if (errorObj.name === "ValidationError") {
        return {
          success: false,
          message: "Invalid submission. Please check your email and try again",
          error: "VALIDATION_ERROR",
        };
      }

      // Handle general errors
      return {
        success: false,
        message: "Something went wrong. Please try again later",
        error: "INTERNAL_ERROR",
      };
    }
  } catch (error: unknown) {
    console.error("💥 PDF access request error:", error);

    const errorObj = error as {
      message?: string;
      code?: number;
      name?: string;
      details?: unknown;
    };

    // Handle validation errors
    if (errorObj.name === "ValidationError") {
      return {
        success: false,
        message: "Invalid submission. Please check your email and try again",
        error: "VALIDATION_ERROR",
      };
    }

    // Handle general errors
    return {
      success: false,
      message: "Something went wrong. Please try again later",
      error: "INTERNAL_ERROR",
    };
  }
}

/**
 * Check if user has already requested access to a specific PDF
 * This can be used to skip the email gate for returning users
 */
export async function checkPdfAccess(
  email: string,
  pdfId: string
): Promise<{ hasAccess: boolean; accessRecord?: PdfAccess }> {
  try {
    const payload = await getPayload({ config });

    const result = await payload.find({
      collection: "pdf-access",
      where: {
        and: [
          { email: { equals: email.toLowerCase().trim() } },
          { pdfId: { equals: pdfId } },
          { isValidSubmission: { equals: true } },
          { accessGranted: { equals: true } },
        ],
      },
      limit: 1,
      overrideAccess: true,
    });

    if (result.docs && result.docs.length > 0) {
      return {
        hasAccess: true,
        accessRecord: result.docs[0] as PdfAccess,
      };
    }

    return { hasAccess: false };
  } catch (error) {
    console.error("Error checking PDF access:", error);
    return { hasAccess: false };
  }
}

/**
 * 📄 PDF ACCESS ACTION FOR FORMDATA
 *
 * FormData-based server action for Formik integration
 */
export async function pdfAccessAction(
  formData: FormData
): Promise<PdfAccessRequestResult> {
  const email = formData.get("email") as string;
  const pdfTitle = formData.get("pdfTitle") as string;
  const pdfId = formData.get("pdfId") as string;
  const source = formData.get("source") as string;
  const pdfUrl = formData.get("pdfUrl") as string;
  const botField = formData.get("botField") as string;
  const parentDocumentId = formData.get("parentDocumentId") as string;

  return requestPdfAccess({
    email,
    pdfTitle,
    pdfId,
    pdfSource: source as
      | "publication"
      | "business-landscape-issue"
      | "business-landscape-article",
    pdfUrl,
    parentDocumentId,
    referrerPage: typeof window !== "undefined" ? window.location.href : "",
    botField,
  });
}
