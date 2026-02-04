import Link from "next/link";

export default function MarketIntelligenceSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <span className="inline-block px-3 py-1 bg-kapita-3 bg-opacity-10 text-white text-sm lg:text-2xl font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Unlock the Power of Local Market Intelligence
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              At Kapita Research, we provide accurate, data-driven insights and
              comprehensive market intelligence tailored for businesses,
              investors, and policymakers in Iraq.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-kapita-3 bg-opacity-20 rounded-full flex items-center justify-center mr-3 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-kapita-3"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    Local Expertise
                  </h3>
                  <p className="text-gray-600">
                    Deep understanding of Iraq&apos;s market dynamics and
                    cultural nuances
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-kapita-3 bg-opacity-20 rounded-full flex items-center justify-center mr-3 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-kapita-3"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    Rigorous Methodology
                  </h3>
                  <p className="text-gray-600">
                    Combining qualitative and quantitative research for
                    comprehensive insights
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-kapita-3 bg-opacity-20 rounded-full flex items-center justify-center mr-3 mt-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 text-kapita-3"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    Actionable Intelligence
                  </h3>
                  <p className="text-gray-600">
                    Insights designed to directly inform strategic business
                    decisions
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/services"
              className="inline-block px-6 py-3 bg-kapita-3 text-white font-medium hover:bg-opacity-90 transition"
            >
              Learn More About Our Services
            </Link>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="aspect-square bg-gray-200 relative overflow-hidden">
              {/* Replace with actual image */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                <span className="text-gray-500">Market Analysis Image</span>
              </div>

              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-kapita-3 bg-opacity-20 rounded-full"></div>
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-kapita-1 bg-opacity-10 rounded-full"></div>
            </div>

            <div className="absolute top-1/2 right-0 transform translate-x-1/4 -translate-y-1/4 bg-white p-6 shadow-lg max-w-xs">
              <div className="text-kapita-1 mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.25 13.5a8.25 8.25 0 018.25-8.25.75.75 0 01.75.75v6.75H18a.75.75 0 01.75.75 8.25 8.25 0 01-16.5 0z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M12.75 3a.75.75 0 01.75-.75 8.25 8.25 0 018.25 8.25.75.75 0 01-.75.75h-7.5a.75.75 0 01-.75-.75V3z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="text-xl font-bold">15+ Years</div>
              <div className="text-gray-600">
                of market research experience in Iraq
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
