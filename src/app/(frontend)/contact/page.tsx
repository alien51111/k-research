"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { submitContactForm } from "@/actions/contact";
import {
  contactFormValidationSchema,
  initialFormValues,
  SERVICE_OPTIONS,
  prepareFormDataForSubmission,
  type ContactFormValues,
} from "@/lib/validation/contactFormValidation";

export default function Contact() {
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleFormSubmit = async (
    values: ContactFormValues,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    setSubmitError("");

    try {
      // Prepare and clean form data
      const cleanedFormData = prepareFormDataForSubmission(values);

      // Get client information for tracking
      const clientInfo = {
        userAgent:
          typeof window !== "undefined"
            ? window.navigator.userAgent
            : "unknown",
        // Note: We can't get real IP on client side, server will handle this
      };

      const result = await submitContactForm(cleanedFormData, clientInfo);

      if (result.success) {
        setSubmitSuccess(true);
        resetForm(); // Reset form using Formik's method
      } else {
        setSubmitError(result.error || result.message);
      }
    } catch (error) {
      console.error("Contact form submission error:", error);
      setSubmitError("An unexpected error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-kapita-1 text-white mt-16 md:mt-20 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg max-w-3xl mx-auto">
            Get in touch with our team to discuss how we can support your
            research needs
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-2">Office Address</h3>
                <address className="not-italic text-gray-700">
                  <p>KAPITA Research</p>
                  <p>Baghdad, Iraq</p>
                </address>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-2">Contact Details</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-3 text-kapita-1 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span>info@kapitaresearch.com</span>
                  </li>
                  <li className="flex items-start">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-3 text-kapita-1 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>+964 123 456 789</span>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>Monday - Thursday: 9:00 AM - 5:00 PM</li>
                  <li>Friday: 9:00 AM - 1:00 PM</li>
                  <li>Saturday - Sunday: Closed</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Connect With Us</h3>
                <div className="flex space-x-4">
                  {/* X (Twitter) */}
                  <a
                    href="https://x.com/kapitaresearch?s=21"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-kapita-1 text-white flex items-center justify-center hover:opacity-80 transition-opacity duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/company/kapita-research/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-kapita-1 text-white flex items-center justify-center hover:opacity-80 transition-opacity duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/idata.iq?igsh=eG5jOG5hbHB3bDZ0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-kapita-1 text-white flex items-center justify-center hover:opacity-80 transition-opacity duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>

              {submitSuccess ? (
                <div className="bg-green-50 border border-green-200 text-green-700 p-6 mb-8">
                  <h3 className="text-lg font-bold mb-2">Thank You!</h3>
                  <p>
                    {`Your message has been sent successfully. We'll get back to
                    you shortly.`}
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-4 px-4 py-2 bg-green-600 text-white hover:opacity-90 transition-opacity duration-300"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <Formik
                  initialValues={initialFormValues}
                  validationSchema={contactFormValidationSchema}
                  onSubmit={handleFormSubmit}
                >
                  {({ isSubmitting, errors, touched }) => (
                    <Form className="space-y-6">
                      {submitError && (
                        <div className="bg-red-50 border border-red-200 text-red-700 p-4 mb-4">
                          <p className="font-medium">Error:</p>
                          <p>{submitError}</p>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <Field
                            type="text"
                            id="name"
                            name="name"
                            className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 ${errors.name && touched.name
                                ? "border-red-500 bg-red-50"
                                : "border-gray-300"
                              }`}
                          />
                          <ErrorMessage
                            name="name"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Email Address{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <Field
                            type="email"
                            id="email"
                            name="email"
                            className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 ${errors.email && touched.email
                                ? "border-red-500 bg-red-50"
                                : "border-gray-300"
                              }`}
                          />
                          <ErrorMessage
                            name="email"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Phone Number
                          </label>
                          <Field
                            type="tel"
                            id="phone"
                            name="phone"
                            className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 ${errors.phone && touched.phone
                                ? "border-red-500 bg-red-50"
                                : "border-gray-300"
                              }`}
                          />
                          <ErrorMessage
                            name="phone"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="company"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Company/Organization
                          </label>
                          <Field
                            type="text"
                            id="company"
                            name="company"
                            className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 ${errors.company && touched.company
                                ? "border-red-500 bg-red-50"
                                : "border-gray-300"
                              }`}
                          />
                          <ErrorMessage
                            name="company"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="service"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Service of Interest{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <Field
                          as="select"
                          id="service"
                          name="service"
                          className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 ${errors.service && touched.service
                              ? "border-red-500 bg-red-50"
                              : "border-gray-300"
                            }`}
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="service"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Subject <span className="text-red-500">*</span>
                        </label>
                        <Field
                          type="text"
                          id="subject"
                          name="subject"
                          className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 ${errors.subject && touched.subject
                              ? "border-red-500 bg-red-50"
                              : "border-gray-300"
                            }`}
                        />
                        <ErrorMessage
                          name="subject"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Message <span className="text-red-500">*</span>
                        </label>
                        <Field
                          as="textarea"
                          id="message"
                          name="message"
                          rows={6}
                          className={`w-full px-4 py-2 border focus:outline-none focus:ring-2 focus:ring-kapita-1 focus:border-transparent transition-all duration-300 resize-vertical ${errors.message && touched.message
                              ? "border-red-500 bg-red-50"
                              : "border-gray-300"
                            }`}
                        />
                        <ErrorMessage
                          name="message"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div>
                        <button
                          type="submit"
                          className="px-8 py-3 bg-kapita-1 text-white font-medium cursor-pointer hover:opacity-90 transition-opacity duration-300 w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Sending..." : "Send Message"}
                        </button>
                      </div>
                    </Form>
                  )}
                </Formik>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Frequently Asked Questions
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xl font-bold mb-4">
                  What services does KAPITA Research offer?
                </h3>
                <p className="text-gray-700">
                  KAPITA Research offers market research services, ready-made
                  research products, data analysis through iDATA platform, and
                  publishes Business Landscape Magazine. We tailor our services
                  to meet the specific needs of businesses, investors, and
                  organizations operating in Iraq.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">
                  How long does a typical research project take?
                </h3>
                <p className="text-gray-700">
                  {`Project timelines vary depending on the scope, methodology,
                  and data collection requirements. Simple projects may take 2-4
                  weeks, while comprehensive market studies can take 2-3 months.
                  We'll provide a detailed timeline during our initial
                  consultation.`}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">
                  Do you offer services outside of Iraq?
                </h3>
                <p className="text-gray-700">
                  While our primary focus is on the Iraqi market, we can also
                  conduct research in neighboring countries and regions where we
                  have established networks and partnerships. Contact us with
                  your specific requirements for more information.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">
                  How can I purchase your research reports?
                </h3>
                <p className="text-gray-700">
                  You can purchase our research reports directly through our
                  website or by contacting our sales team. We offer both
                  individual report purchases and subscription options for
                  organizations that need regular access to our research.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
