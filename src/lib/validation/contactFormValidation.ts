import * as Yup from "yup";

/**
 * 📋 CONTACT FORM VALIDATION SCHEMA
 *
 * This file contains Yup validation schemas for the contact form.
 *
 * Key Features:
 * 1. 🔐 Comprehensive field validation
 * 2. 📱 Phone number format validation
 * 3. 📧 Email format validation
 * 4. 📝 Message and subject length validation
 * 5. 🎯 Service selection validation
 * 6. 🧹 Input sanitization and trimming
 *
 * Validation Rules:
 * - Name: Required, 2-50 characters, trimmed
 * - Email: Required, valid email format, trimmed and lowercase
 * - Phone: Optional, valid phone format if provided
 * - Company: Optional, max 100 characters if provided
 * - Subject: Required, 3-100 characters, trimmed
 * - Message: Required, 10-1000 characters, trimmed
 * - Service: Required, must be one of predefined options
 */

// Define the form data interface for type safety
export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  service: string;
}

// Initial form values
export const initialFormValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
  service: "general",
};

// Valid service options (must match backend validation)
export const SERVICE_OPTIONS = [
  { value: "general", label: "General Inquiry" },
  { value: "market-research", label: "Market Research Services" },
  { value: "research-products", label: "Research Products" },
  { value: "magazine", label: "Business Landscape Magazine" },
  { value: "idata", label: "iData Services" },
  { value: "partnership", label: "Partnership/Collaboration" },
] as const;

// Extract valid service values for validation
const validServiceValues = SERVICE_OPTIONS.map((option) => option.value);

/**
 * Main contact form validation schema
 *
 * How this works:
 * - Each field has specific validation rules
 * - Transform functions clean and format input data
 * - Test functions provide custom validation logic
 * - Error messages are user-friendly and descriptive
 */
export const contactFormValidationSchema = Yup.object({
  // Name validation - required, length limits, trimming
  name: Yup.string()
    .transform((value) => value?.trim() || "") // Remove leading/trailing spaces
    .required("Full name is required")
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must not exceed 50 characters")
    .matches(
      /^[a-zA-Z\s\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+$/,
      "Name can only contain letters and spaces"
    ),

  // Email validation - required, valid format, transformed to lowercase
  email: Yup.string()
    .transform((value) => value?.trim().toLowerCase() || "") // Clean and lowercase
    .required("Email address is required")
    .email("Please enter a valid email address")
    .max(255, "Email address is too long"),

  // Phone validation - optional but must be valid format if provided
  phone: Yup.string()
    .transform((value) => value?.trim() || "") // Clean input
    .optional()
    .test(
      "phone-format",
      "Please enter a valid phone number",
      function (value) {
        // If no value provided, it's valid (optional field)
        if (!value || value === "") return true;

        // Phone number validation - supports international formats
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{7,15}$/;
        return phoneRegex.test(value);
      }
    ),

  // Company validation - optional, length limit if provided
  company: Yup.string()
    .transform((value) => value?.trim() || "") // Clean input
    .optional()
    .max(100, "Company name must not exceed 100 characters"),

  // Subject validation - required, length limits
  subject: Yup.string()
    .transform((value) => value?.trim() || "") // Remove extra spaces
    .required("Subject is required")
    .min(3, "Subject must be at least 3 characters long")
    .max(100, "Subject must not exceed 100 characters"),

  // Message validation - required, length limits
  message: Yup.string()
    .transform((value) => value?.trim() || "") // Clean input
    .required("Message is required")
    .min(10, "Message must be at least 10 characters long")
    .max(1000, "Message must not exceed 1000 characters"),

  // Service validation - required, must be valid option
  service: Yup.string()
    .required("Please select a service of interest")
    .oneOf(validServiceValues, "Please select a valid service option"),
});

/**
 * Async validation for server-side checks (optional enhancement)
 * This can be used for things like checking if email already exists, etc.
 */
export const validateContactFormAsync = async (
  values: ContactFormValues
): Promise<{ [key: string]: string }> => {
  const errors: { [key: string]: string } = {};

  // Example: Check for disposable email domains (optional)
  const disposableEmailDomains = [
    "tempmail.org",
    "10minutemail.com",
    "guerrillamail.com",
  ];
  const emailDomain = values.email.split("@")[1]?.toLowerCase();

  if (emailDomain && disposableEmailDomains.includes(emailDomain)) {
    errors.email = "Please use a permanent email address";
  }

  // Example: Custom business logic validation
  if (values.service === "partnership" && values.message.length < 50) {
    errors.message =
      "Partnership inquiries require a more detailed message (minimum 50 characters)";
  }

  return errors;
};

/**
 * Form submission preparation
 * Transforms and validates data before sending to server
 */
export const prepareFormDataForSubmission = (
  values: ContactFormValues
): ContactFormValues => {
  return {
    ...values,
    name: values.name.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim() || "",
    company: values.company.trim() || "",
    subject: values.subject.trim(),
    message: values.message.trim(),
    service: values.service,
  };
};

/**
 * Error formatting utility
 * Converts Yup validation errors to user-friendly format
 */
export const formatValidationErrors = (errors: { [key: string]: string }) => {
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
