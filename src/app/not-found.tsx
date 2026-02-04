import Link from "next/link";
import "./(frontend)/globals.css";
/**
 * 🔍 NOT FOUND PAGE
 *
 * Clean, branded 404 page that aligns with KAPITA Research's professional identity.
 *
 * Design principles:
 * 1. 🎨 Consistent with brand styling (kapita-1 color, typography)
 * 2. 🧭 Helpful navigation to guide users back to content
 * 3. 💼 Professional tone matching research/business context
 * 4. 📱 Responsive design following site patterns
 * 5. ✨ Subtle animations with opacity hover effects
 *
 * Why this approach works:
 * - Maintains brand consistency across all pages
 * - Provides clear next steps for users
 * - Keeps professional appearance without being overly complex
 * - Uses familiar site navigation patterns
 */

export default function NotFound() {
  return (
    <html lang="en">
      <head />
      <body className="antialiased min-h-screen flex flex-col bg-white">
        {/* Header Section - Matches brand pattern */}
        <section className="bg-kapita-1 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <div className="mb-8">
              {/* Large 404 Display */}
              <div className="relative inline-block">
                <div className="text-8xl md:text-9xl font-bold text-white/20 mb-2">
                  404
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl md:text-7xl font-bold text-white animate-pulse">
                    404
                  </div>
                </div>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Page Not Found
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved.
            </p>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              {/* Error Message */}
              <div className="mb-12 bg-white p-8  shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">
                  Sorry, we couldn&apos;t find this page
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  The page you are looking for might have been moved, deleted,
                  or you might have entered an incorrect URL. Let us help you
                  find what you&apos;re looking for.
                </p>
              </div>

              {/* Quick Navigation */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {/* Homepage */}
                <Link
                  href="/"
                  className="group p-6 bg-white border border-gray-200 hover:border-kapita-1 transition-all duration-300 hover:shadow-xl "
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-kapita-1 text-white mx-auto mb-4 group-hover:opacity-90 transition-opacity duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-kapita-1 transition-colors duration-300">
                    Homepage
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Return to our homepage and explore our latest research and
                    insights
                  </p>
                </Link>

                {/* Research & Publications */}
                <Link
                  href="/publications"
                  className="group p-6 bg-white border border-gray-200 hover:border-kapita-1 transition-all duration-300 hover:shadow-xl "
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-kapita-1 text-white mx-auto mb-4 group-hover:opacity-90 transition-opacity duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-kapita-1 transition-colors duration-300">
                    Research & Publications
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Browse our comprehensive research reports and market
                    intelligence
                  </p>
                </Link>

                {/* Services */}
                <Link
                  href="/services"
                  className="group p-6 bg-white border border-gray-200 hover:border-kapita-1 transition-all duration-300 hover:shadow-xl "
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-kapita-1 text-white mx-auto mb-4 group-hover:opacity-90 transition-opacity duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V6m8 0a2 2 0 012 2v8.5l-3-3-3 3v-8.5a2 2 0 012-2z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-kapita-1 transition-colors duration-300">
                    Our Services
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Discover our market research and consulting services
                  </p>
                </Link>
              </div>

              {/* Search Suggestion */}
              <div className="bg-white p-8 border border-gray-200  shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Still can&apos;t find what you&apos;re looking for?
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our team is here to help you find the market intelligence and
                  research you need.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact"
                    className="px-8 py-3 bg-kapita-1 text-white font-medium hover:opacity-90 transition-opacity duration-300 text-center  shadow-sm"
                  >
                    Contact Our Team
                  </Link>
                  <Link
                    href="/about"
                    className="px-8 py-3 border border-kapita-1 text-kapita-1 font-medium hover:bg-kapita-1 hover:text-white transition-all duration-300 text-center "
                  >
                    Learn About Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
