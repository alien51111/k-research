"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Formik, Form, Field, FormikHelpers } from "formik";
import { pdfAccessAction } from "@/actions/pdfAccess";
import type { PdfAccessData } from "@/types/index";

import {
  pdfAccessValidationSchema,
  getInitialPdfAccessFormValues,
  preparePdfAccessDataForSubmission,
  type PdfAccessFormValues,
} from "@/lib/validation/pdfAccessValidation";
import { getStoredUserEmail, storeUserEmail } from "@/utils/emailStorage";

/**
 * 📄 PDF ACCESS MODAL COMPONENT
 *
 * This component creates a beautiful modal for collecting emails before PDF downloads.
 *
 * Features:
 * 1. 🎨 Beautiful animations using Framer Motion
 * 2. 🤖 Bot protection with honeypot field
 * 3. 📧 Email validation and form handling
 * 4. ✅ Success/error feedback with smooth transitions
 * 5. 🎯 Auto-download PDF after successful submission
 * 6. 📱 Responsive design for all screen sizes
 *
 * Animations Used:
 * - modalBackdrop: Fade-in background overlay with staggered animation
 * - modalContainer: Scale-up entrance with bounce effect
 * - slideIn: Slide-in animation for form elements
 * - pulseHeartbeat: Subtle pulse animation for submit button
 * - successCheckmark: Checkmark animation on successful submission
 * - shimmer: Loading shimmer effect during submission
 */

interface PdfAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfData: PdfAccessData;
}

export default function PdfAccessModal({
  isOpen,
  onClose,
  pdfData,
}: PdfAccessModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasStoredUserEmail, setHasStoredUserEmail] = useState(false);
  const [storedEmail, setStoredEmail] = useState<string | null>(null);
  const [showEmailForm, setShowEmailForm] = useState(false);

  // Check for stored email when modal opens
  useEffect(() => {
    if (isOpen) {
      const email = getStoredUserEmail();
      if (email) {
        setStoredEmail(email);
        setHasStoredUserEmail(true);
        setShowEmailForm(false);
      } else {
        setHasStoredUserEmail(false);
        setShowEmailForm(true);
      }
    }
  }, [isOpen]);

  // Animation variants for different UI elements
  const modalBackdrop: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalContainer: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300,
      },
    },
    exit: { opacity: 0, scale: 0.8 },
  };

  const slideIn: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { delay: 0.1 } },
  };

  // Direct animation properties (not variants)
  const pulseHeartbeat = {
    scale: [1, 1.05, 1] as number[],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  };

  const successCheckmark: Variants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 200,
      },
    },
  };

  const shimmer = {
    backgroundPosition: ["200% 0", "-200% 0"] as string[],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "linear" as const,
    },
  };

  // Handle direct PDF access with stored email
  const handleDirectPdfAccess = async () => {
    if (!storedEmail) return;
    
    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      // Create form data with stored email
      const formData = new FormData();
      formData.append("email", storedEmail);
      formData.append("pdfTitle", pdfData.title);
      formData.append("pdfId", pdfData.id);
      formData.append("source", pdfData.source);
      formData.append("pdfUrl", pdfData.url || "");
      formData.append("parentDocumentId", pdfData.parentDocumentId || "");
      // Honeypot field - should always be empty
      formData.append("botField", "");

      const result = await pdfAccessAction(formData);

      if (result.success) {
        setIsSuccess(true);

        // Auto-download PDF after successful submission
        if (pdfData.url) {
          setTimeout(() => {
            const link = document.createElement("a");
            link.href = pdfData.url!;
            link.download = pdfData.title;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }, 1000);
        }

        // Close modal after a delay
        setTimeout(() => {
          onClose();
          setIsSuccess(false);
        }, 3000);
      } else {
        setErrorMessage(result.message || "An error occurred");
      }
    } catch (error) {
      console.error("PDF access error:", error);
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle form submission with Formik
  const handleSubmit = async (
    values: PdfAccessFormValues,
    { setSubmitting, setFieldError }: FormikHelpers<PdfAccessFormValues>
  ) => {
    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      // Prepare form data for submission
      const cleanedValues = preparePdfAccessDataForSubmission(values);

      // Create form data with honeypot protection
      const formData = new FormData();
      formData.append("email", cleanedValues.email);
      formData.append("pdfTitle", pdfData.title);
      formData.append("pdfId", pdfData.id);
      formData.append("source", pdfData.source);
      formData.append("pdfUrl", pdfData.url || "");
      formData.append("parentDocumentId", pdfData.parentDocumentId || "");
      // Honeypot field - should always be empty
      formData.append("botField", "");

      const result = await pdfAccessAction(formData);

      if (result.success) {
        // Store email for future use
        storeUserEmail(cleanedValues.email);
        
        setIsSuccess(true);

        // Auto-download PDF after successful submission
        if (pdfData.url) {
          setTimeout(() => {
            const link = document.createElement("a");
            link.href = pdfData.url!;
            link.download = pdfData.title;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }, 1000);
        }

        // Close modal after a delay
        setTimeout(() => {
          onClose();
          setIsSuccess(false);
        }, 3000);
      } else {
        setErrorMessage(result.message || "An error occurred");
        if (result.message?.includes("email")) {
          setFieldError("email", result.message);
        }
      }
    } catch (error) {
      console.error("PDF access error:", error);
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    setShowEmailForm(false);
    onClose();
  };

  // Handle changing email
  const handleChangeEmail = () => {
    setShowEmailForm(true);
    setHasStoredUserEmail(false);
  };


  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 mt-10 md:mt-20 bg-black bg-opacity-50"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={handleClose}
        >
          <motion.div
            className="relative w-full max-w-md bg-white shadow-2xl border border-gray-200"
            variants={modalContainer}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="cursor-pointer absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Header Section */}
            <div className="bg-gradient-to-r from-kapita-1 to-kapita-3 p-6">
              <motion.div className="text-center" variants={slideIn}>
                <div className="w-16 h-16 bg-white/20 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 10v6m0-6V4m0 6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold mb-2">📄 Download PDF</h2>
                <p className="text-black text-sm">
                  Enter your email to access this document
                </p>
              </motion.div>
            </div>

            <div className="p-6">
              {!isSuccess ? (
                <>
                  {/* Document Info */}
                  <motion.div
                    className="mb-6 p-4 bg-gray-50 border-l-4 border-kapita-3"
                    variants={slideIn}
                  >
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Document:
                    </h3>
                    <p className="text-sm text-gray-600 break-words">
                      {pdfData.title}
                    </p>
                  </motion.div>

                  {/* Show stored email confirmation or form */}
                  {hasStoredUserEmail && !showEmailForm ? (
                    <motion.div className="space-y-4" variants={slideIn}>
                      {/* Stored Email Confirmation */}
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center mb-2">
                          <svg
                            className="w-5 h-5 text-green-600 mr-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-sm font-medium text-green-800">
                            Using saved email
                          </span>
                        </div>
                        <p className="text-sm text-green-700 break-words">
                          {storedEmail}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-3">
                        <motion.button
                          onClick={handleDirectPdfAccess}
                          className="w-full bg-kapita-3 text-white py-3 px-6 font-medium hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isSubmitting}
                          animate={isSubmitting ? {} : pulseHeartbeat}
                        >
                          {isSubmitting ? (
                            <motion.div
                              className="flex items-center justify-center"
                              style={{
                                background:
                                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                                backgroundSize: "200% 100%",
                              }}
                              animate={shimmer}
                            >
                              <svg
                                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                              Processing...
                            </motion.div>
                          ) : (
                            <span className="flex items-center justify-center">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                              </svg>
                              Download PDF
                            </span>
                          )}
                        </motion.button>

                        <div className="flex justify-center">
                          <button
                            onClick={handleChangeEmail}
                            className="bg-gray-100 text-gray-700 py-2 px-6 text-sm font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-300"
                          >
                            Use Different Email
                          </button>
                        </div>
                      </div>

                      {/* Error Message */}
                      {errorMessage && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-sm text-red-600">{errorMessage}</p>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    /* Email Form */
                    <Formik
                    initialValues={getInitialPdfAccessFormValues()}
                    validationSchema={pdfAccessValidationSchema}
                    onSubmit={handleSubmit}
                  >
                    {({ isSubmitting: formikSubmitting, errors, touched }) => (
                      <Form className="space-y-4" noValidate>
                        <motion.div variants={slideIn}>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-2"
                          >
                            Email Address{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <Field
                            type="email"
                            id="email"
                            name="email"
                            className={`w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-kapita-1 transition-all duration-300 ${
                              (errors.email && touched.email) || errorMessage
                                ? "border-red-500 bg-red-50"
                                : "border-gray-300"
                            }`}
                            placeholder="your@email.com"
                            disabled={isSubmitting || formikSubmitting}
                            autoComplete="email"
                          />
                          {/* Show only one validation message */}
                          {errors.email && touched.email ? (
                            <div className="mt-1 text-sm text-red-600">
                              {errors.email}
                            </div>
                          ) : errorMessage ? (
                            <div className="mt-1 text-sm text-red-600">
                              {errorMessage}
                            </div>
                          ) : null}
                        </motion.div>

                        {/* Submit button */}
                        <motion.button
                          type="submit"
                          className="w-full bg-kapita-3 text-white py-3 px-6 font-medium hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isSubmitting || formikSubmitting}
                          animate={
                            isSubmitting || formikSubmitting
                              ? {}
                              : pulseHeartbeat
                          }
                        >
                          {isSubmitting || formikSubmitting ? (
                            <motion.div
                              className="flex items-center justify-center"
                              style={{
                                background:
                                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                                backgroundSize: "200% 100%",
                              }}
                              animate={shimmer}
                            >
                              <svg
                                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                              Processing...
                            </motion.div>
                          ) : (
                            <span className="flex items-center justify-center cursor-pointer">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                              </svg>
                              Get PDF Access
                            </span>
                          )}
                        </motion.button>
                      </Form>
                    )}
                  </Formik>
                  )}

                  {/* Security notice */}
                  <motion.div
                    className="mt-6 pt-4 border-t border-gray-200"
                    variants={slideIn}
                  >
                    <p className="text-xs text-gray-500 text-center">
                      🔒 Your email is safe with us. We respect your privacy and
                      won&apos;t spam you.
                    </p>
                  </motion.div>
                </>
              ) : (
                /* Success state */
                <motion.div
                  className="text-center py-8"
                  initial="hidden"
                  animate="visible"
                >
                  <motion.div
                    className="w-16 h-16 bg-green-100 flex items-center justify-center mx-auto mb-4"
                    variants={successCheckmark}
                  >
                    <svg
                      className="w-8 h-8 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Success!
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Your download will start shortly...
                    <br />
                    This window will close automatically.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
