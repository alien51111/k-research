"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import {
  getStoredUserEmail,
  clearStoredEmail,
  storeUserEmail,
  getEmailExpiryDays,
  isValidEmail,
} from "@/utils/emailStorage";

/**
 * 📧 EMAIL MANAGER COMPONENT
 * 
 * This component provides a clean interface for users to manage their stored email.
 * Can be used in footer, settings, or as a standalone component.
 * 
 * Features:
 * 1. 🎨 Beautiful animations and transitions
 * 2. 📧 Email validation and management
 * 3. ⏰ Shows email expiry information
 * 4. 🔄 Easy email updates and clearing
 * 5. 📱 Responsive design
 * 6. 🎯 Type-safe operations
 */

interface EmailManagerProps {
  className?: string;
  showExpiryInfo?: boolean;
  compact?: boolean;
}

interface EmailFormValues {
  email: string;
}

const emailValidationSchema = Yup.object({
  email: Yup.string()
    .transform((value) => value?.trim().toLowerCase() || "")
    .required("Email address is required")
    .email("Please enter a valid email address")
    .max(255, "Email address is too long")
    .test(
      "no-disposable-email",
      "Please use a permanent email address",
      function (value) {
        if (!value) return true;
        return isValidEmail(value);
      }
    ),
});

export default function EmailManager({
  className = "",
  showExpiryInfo = true,
  compact = false,
}: EmailManagerProps) {
  const [storedEmail, setStoredEmail] = useState<string | null>(null);
  const [expiryDays, setExpiryDays] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Load stored email on component mount
  useEffect(() => {
    const email = getStoredUserEmail();
    setStoredEmail(email);
    if (showExpiryInfo) {
      setExpiryDays(getEmailExpiryDays());
    }
  }, [showExpiryInfo]);

  const handleSubmit = async (
    values: EmailFormValues,
    { setSubmitting, setFieldError }: FormikHelpers<EmailFormValues>
  ) => {
    try {
      setIsSubmitting(true);
      setMessage(null);

      const result = storeUserEmail(values.email);
      
      if (result.success) {
        setStoredEmail(values.email);
        setExpiryDays(getEmailExpiryDays());
        setIsEditing(false);
        setMessage({ type: "success", text: "Email saved successfully!" });
        
        // Clear success message after 3 seconds
        setTimeout(() => setMessage(null), 3000);
      } else {
        setFieldError("email", result.message);
        setMessage({ type: "error", text: result.message });
      }
    } catch (error) {
      console.error("Error saving email:", error);
      setMessage({ type: "error", text: "Failed to save email. Please try again." });
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  const handleClearEmail = () => {
    clearStoredEmail();
    setStoredEmail(null);
    setExpiryDays(null);
    setMessage({ type: "success", text: "Email cleared successfully!" });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEditEmail = () => {
    setIsEditing(true);
    setMessage(null);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setMessage(null);
  };

  if (compact) {
    return (
      <div className={`text-sm ${className}`}>
        {storedEmail ? (
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">Saved email:</span>
            <span className="font-medium text-gray-800">{storedEmail}</span>
            <button
              onClick={handleEditEmail}
              className="text-kapita-3 hover:text-kapita-1 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handleClearEmail}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              Clear
            </button>
          </div>
        ) : (
          <button
            onClick={handleEditEmail}
            className="text-kapita-3 hover:text-kapita-1 transition-colors"
          >
            Save email for faster downloads
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Email Preferences</h3>
        {storedEmail && !isEditing && (
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Saved
            </span>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!storedEmail || isEditing ? (
          <motion.div
            key="email-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Formik
              initialValues={{ email: storedEmail || "" }}
              validationSchema={emailValidationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched }) => (
                <Form className="space-y-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email Address
                    </label>
                    <Field
                      type="email"
                      id="email"
                      name="email"
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-kapita-1 transition-colors ${
                        errors.email && touched.email
                          ? "border-red-500 bg-red-50"
                          : "border-gray-300"
                      }`}
                      placeholder="your@email.com"
                      disabled={isSubmitting}
                    />
                    {errors.email && touched.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-kapita-3 text-white py-2 px-4 rounded-md font-medium hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Saving..." : "Save Email"}
                    </button>
                    {storedEmail && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>
          </motion.div>
        ) : (
          <motion.div
            key="email-display"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="space-y-4">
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
                    Email saved for faster downloads
                  </span>
                </div>
                <p className="text-sm text-green-700 break-words">{storedEmail}</p>
                {showExpiryInfo && expiryDays !== null && (
                  <p className="text-xs text-green-600 mt-1">
                    Expires in {expiryDays} day{expiryDays !== 1 ? "s" : ""}
                  </p>
                )}
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleEditEmail}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-md font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all"
                >
                  Change Email
                </button>
                <button
                  onClick={handleClearEmail}
                  className="flex-1 bg-red-100 text-red-700 py-2 px-4 rounded-md font-medium hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all"
                >
                  Clear Email
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message Display */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mt-4 p-3 rounded-md ${
              message.type === "success"
                ? "bg-green-50 border border-green-200 text-green-700"
                : "bg-red-50 border border-red-200 text-red-700"
            }`}
          >
            <div className="flex items-center">
              {message.type === "success" ? (
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              <span className="text-sm">{message.text}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Help Text */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          💡 Save your email to skip the form when downloading PDFs. Your email is stored locally and expires after 30 days.
        </p>
      </div>
    </div>
  );
}
