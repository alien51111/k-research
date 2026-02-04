"use client";

import { useState } from "react";
import { submitNewsletter } from "../../../actions/newsletter";

/**
 * 📧 ENHANCED NEWSLETTER SECTION
 *
 * Features implemented:
 * 1. 🎨 Improved UI with borders and focus effects
 * 2. 🤖 Bot protection using honeypot technique
 * 3. 📊 Form submission via Server Actions (no API routing conflicts)
 * 4. ✅ Form validation and user feedback
 * 5. 🔄 Loading states during submission
 *
 * How the bot protection works:
 * - Hidden honeypot field that bots typically fill but humans can't see
 * - Real users won't interact with this field (positioned off-screen)
 * - If honeypot field is filled, submission is flagged as spam
 * - Field is not disabled so bots can still access it
 *
 * Styling enhancements:
 * - Input field has visible border with focus effects
 * - Submit button has hover animations
 * - Responsive design with smooth transitions
 *
 * Server Actions vs API Routes:
 * - Server actions provide direct access to Payload without routing conflicts
 * - Better performance and simpler error handling
 * - Automatic CSRF protection and type safety
 */
export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Get the honeypot field value
    const formData = new FormData(e.currentTarget);
    const botField = formData.get("website") as string; // honeypot field

    setIsSubmitting(true);
    setMessage("");
    setMessageType("");

    try {
      // Use server action for submission
      const result = await submitNewsletter({
        email: email,
        botField: botField || "",
      });

      if (result.success) {
        setMessage(result.message);
        setMessageType("success");
        setEmail(""); // Clear form
      } else {
        setMessage(result.message);
        setMessageType("error");
      }
    } catch {
      setMessage(
        "🌐 Network error. Please check your connection and try again."
      );
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-brand-coral text-white relative overflow-hidden">
      {/* Beautiful animated background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(255,255,255,0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Informed with Our Newsletter
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to receive updates on our latest research, reports, and
            market insights.
          </p>

          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 relative">
              {/* Main email input with enhanced styling */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                disabled={isSubmitting}
                className="
                  px-4 py-3 w-full text-white
                  border-2 border-white/30 
                  bg-white/10 backdrop-blur-sm
                  focus:outline-none focus:border-white/50 focus:bg-white/20
                  transition-all duration-300 ease-in-out
                  rounded-lg
                  disabled:opacity-50 disabled:cursor-not-allowed
                  placeholder:text-white/70
                "
              />

              {/* 🤖 HONEYPOT FIELD - Bot Protection */}
              {/* This field should remain invisible to users but accessible to bots */}
              <input
                type="text"
                name="website"
                autoComplete="off"
                tabIndex={-1}
                style={{
                  position: "absolute",
                  left: "-9999px",
                  top: "0",
                  width: "1px",
                  height: "1px",
                  opacity: 0,
                  zIndex: -1,
                }}
                aria-hidden="true"
              />

              {/* Submit button with enhanced hover effects */}
              <button
                type="submit"
                disabled={isSubmitting || !email.trim()}
                className="
                  px-6 py-3 bg-brand-golden-yellow text-white font-medium 
                  hover:bg-brand-golden-yellow/90 hover:shadow-lg 
                  active:scale-95
                  transition-all duration-300 ease-in-out
                  whitespace-nowrap rounded-lg
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                  transform cursor-pointer
                "
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></div>
                    Subscribing...
                  </span>
                ) : (
                  "Subscribe"
                )}
              </button>
            </div>

            {/* Status message display */}
            {message && (
              <div
                className={`
                mt-4 p-3 text-sm font-medium rounded-lg
                ${
                  messageType === "success"
                    ? "bg-status-success-background text-status-success-text border border-status-success-border"
                    : "bg-status-error-background text-status-error-text border border-status-error-border"
                }
              `}
              >
                {message}
              </div>
            )}
          </form>

          <p className="text-sm mt-6 opacity-80">
            We respect your privacy. Your information will never be shared with
            third parties.
          </p>
        </div>
      </div>
    </section>
  );
}
