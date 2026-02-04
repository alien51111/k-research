import * as Yup from "yup";
import { getStoredUserEmail, isValidEmail, sanitizeEmail } from "@/utils/emailStorage";

/**
 * 📄 PDF ACCESS FORM VALIDATION SCHEMA
 *
 * This file contains Yup validation schemas for the PDF access modal form.
 * Follows the same patterns as contactFormValidation.ts for consistency.
 *
 * Key Features:
 * 1. 📧 Email format validation with disposable domain checking
 * 2. 🧹 Input sanitization and trimming
 * 3. 🚨 Enhanced error messages
 * 4. 🔗 Type safety with TypeScript interfaces
 * 5. 🤖 Bot protection preparation (honeypot field)
 * 6. 💾 Integration with stored email functionality
 *
 * Validation Rules:
 * - Email: Required, valid email format, trimmed and lowercase
 * - Anti-disposable email protection
 * - Consistent error messaging
 * - Automatic fallback to stored email when available
 */

// Define the form data interface for type safety
export interface PdfAccessFormValues {
  email: string;
  // Note: botField is handled separately in the component for security
}

// Initial form values - try to get stored email first
export const getInitialPdfAccessFormValues = (): PdfAccessFormValues => {
  const storedEmail = getStoredUserEmail();
  return {
    email: storedEmail || "",
  };
};

// Default initial values (fallback)
export const initialPdfAccessFormValues: PdfAccessFormValues = {
  email: "",
};

/**
 * PDF Access form validation schema
 *
 * How this works:
 * - Email field has comprehensive validation
 * - Transform functions clean and format input data
 * - Test functions provide custom validation logic for disposable emails
 * - Error messages are user-friendly and descriptive
 */
export const pdfAccessValidationSchema = Yup.object({
  // Email validation - required, valid format, transformed to lowercase
  email: Yup.string()
    .transform((value) => value?.trim().toLowerCase() || "") // Clean and lowercase
    .required("Email address is required")
    .email("Please enter a valid email address")
    .max(255, "Email address is too long")
    .test(
      "no-disposable-email",
      "Please use a permanent email address (temporary email services are not allowed)",
      function (value) {
        if (!value) return true; // Let the required check handle empty values

        // Check for common disposable email domains
        const disposableEmailDomains = [
          "tempmail.org",
          "10minutemail.com",
          "guerrillamail.com",
          "mailinator.com",
          "throwaway.email",
          "temp-mail.org",
          "guerrilla-mail.com",
          "sharklasers.com",
          "1secmail.com",
          "dispostable.com",
          "tempail.com",
          "24hourmail.com",
          "burnermail.io",
          "trashmail.com",
        ];

        const emailDomain = value.split("@")[1]?.toLowerCase();
        return !emailDomain || !disposableEmailDomains.includes(emailDomain);
      }
    )
    .test(
      "professional-email",
      "Please use a real email address",
      function (value) {
        if (!value) return true; // Let the required check handle empty values

        // Check for obviously fake or test emails
        const suspiciousPatterns = [
          /test@/i,
          /fake@/i,
          /demo@/i,
          /example@/i,
          /noreply@/i,
          /^test\d*@/i,
          /^fake\d*@/i,
        ];

        return !suspiciousPatterns.some((pattern) => pattern.test(value));
      }
    ),
});

/**
 * Form submission preparation
 * Transforms and validates data before sending to server
 * Also stores the email for future use
 */
export const preparePdfAccessDataForSubmission = (
  values: PdfAccessFormValues
): PdfAccessFormValues => {
  const sanitizedEmail = sanitizeEmail(values.email);
  
  // Store the email for future use (only if it's valid)
  if (isValidEmail(sanitizedEmail)) {
    // Import storeUserEmail dynamically to avoid SSR issues
    import("@/utils/emailStorage").then(({ storeUserEmail }) => {
      storeUserEmail(sanitizedEmail);
    });
  }
  
  return {
    email: sanitizedEmail,
  };
};

/**
 * Checks if user has a valid stored email
 */
export const hasStoredEmail = (): boolean => {
  return getStoredUserEmail() !== null;
};

/**
 * Gets the stored email for direct use (bypassing form)
 */
export const getStoredEmailForSubmission = (): string | null => {
  return getStoredUserEmail();
};

/**
 * Email domain validation utility
 * Can be used for additional async validation if needed
 */
export const validateEmailDomain = async (email: string): Promise<boolean> => {
  try {
    const domain = email.split("@")[1]?.toLowerCase();
    if (!domain) return false;

    // Basic domain format validation
    const domainRegex =
      /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
    return domainRegex.test(domain);
  } catch {
    return false;
  }
};

/**
 * Error formatting utility specific to PDF access
 * Converts Yup validation errors to user-friendly format
 */
export const formatPdfAccessValidationErrors = (errors: {
  [key: string]: string;
}) => {
  const formattedErrors: { [key: string]: string } = {};

  Object.keys(errors).forEach((key) => {
    // Capitalize first letter and ensure proper punctuation
    const message = errors[key];
    formattedErrors[key] =
      message.charAt(0).toUpperCase() +
      message.slice(1) +
      (message.endsWith(".") ? "" : ".");
  });

  return formattedErrors;
};
