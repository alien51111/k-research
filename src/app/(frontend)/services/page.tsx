"use client";

import { useState } from "react";
import Link from "next/link";

// Service categories
const services = [
  {
    id: "market-research",
    title: "Market Research Services",
    description:
      "Tailored research solutions designed to support market entry, growth, and strategic decision-making through customized insights.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
  {
    id: "research-products",
    title: "Research Products",
    description:
      "Ready-made industry reports providing in-depth market intelligence on high-demand sectors for multiple clients.",
    disabled: true, // Hidden for now - can be re-enabled by setting to false
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 12h6m-6 4h6m-6-8h6M5 6h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"
        />
      </svg>
    ),
  },
  {
    id: "research-magazine",
    title: "Research Magazine",
    description:
      "A leading publication highlighting key developments in Iraq's private sector, reaching business leaders and investors.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
  },
  {
    id: "idata",
    title: "iDATA",
    description:
      "Iraq's premier data platform, offering accessible, reliable insights to foster a data-driven business environment.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className="w-10 h-10"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
        />
      </svg>
    ),
  },
];

// Market Research service details
const MarketResearchContent = ({ showAllConsultancy, setShowAllConsultancy }: { showAllConsultancy: boolean; setShowAllConsultancy: (value: boolean) => void }) => (
  <div>
    <p className="text-lg mb-8">
      KAPITA provides a broad range of tailored research services including:
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      <div className="bg-white p-6">
        <h3 className="text-xl font-bold mb-4">Market Entry Services</h3>
        <p className="text-gray-700 mb-4">
          Services to assist in entering new markets with thorough analysis and
          strategic approaches.
        </p>
        <ul className="space-y-4">
          <li className="flex">
            <div className="mr-4 text-kapita-1">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">Market Intelligence</h4>
              <p className="text-sm text-gray-600">
                Analyzing industries, competitors, and market size.
              </p>
            </div>
          </li>
          <li className="flex">
            <div className="mr-4 text-kapita-1">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">
                Consumer Insights & Segmentation
              </h4>
              <p className="text-sm text-gray-600">
                Identifying target customers and understanding behavior
                patterns.
              </p>
            </div>
          </li>
          <li className="flex">
            <div className="mr-4 text-kapita-1">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">
                Concept Validation & Pricing Research
              </h4>
              <p className="text-sm text-gray-600">
                Testing new concepts and determining ideal pricing.
              </p>
            </div>
          </li>
        </ul>
      </div>
      <div className="bg-white p-6">
        <h3 className="text-xl font-bold mb-4">Market Approach Services</h3>
        <p className="text-gray-700 mb-4">
          Strategies for effectively approaching target markets.
        </p>
        <ul className="space-y-4">
          <li className="flex">
            <div className="mr-4 text-kapita-2">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">
                Ad Testing & Campaign Effectiveness
              </h4>
              <p className="text-sm text-gray-600">
                Evaluating advertising messages and campaign impact.
              </p>
            </div>
          </li>
          <li className="flex">
            <div className="mr-4 text-kapita-2">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">Corporate & B2B Research</h4>
              <p className="text-sm text-gray-600">
                Tailoring strategies for businesses targeting other businesses.
              </p>
            </div>
          </li>
          <li className="flex">
            <div className="mr-4 text-kapita-2">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">
                Digital & Social Media Analytics
              </h4>
              <p className="text-sm text-gray-600">
                Monitoring and analyzing digital marketing activities.
              </p>
            </div>
          </li>
        </ul>
      </div>
      <div className="bg-white p-6">
        <h3 className="text-xl font-bold mb-4">Consultancy Services</h3>
        <p className="text-gray-700 mb-4">
          Helping companies in Iraq and the region turn data and ideas into
          clear strategies, stronger products, and better performance.
        </p>
        <ul className="space-y-4">
          <li className="flex">
            <div className="mr-4 text-brand-golden-yellow">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">Strategy & Direction</h4>
              <p className="text-sm text-gray-600">
                Align vision, priorities, and roadmaps so everyone works toward
                the same goals.
              </p>
            </div>
          </li>
          <li className="flex">
            <div className="mr-4 text-brand-golden-yellow">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">Research & R&D Systems</h4>
              <p className="text-sm text-gray-600">
                Set up simple, repeatable ways to collect, store, and use market
                and customer insights.
              </p>
            </div>
          </li>
          <li className="flex">
            <div className="mr-4 text-brand-golden-yellow">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold">Product & Service Development</h4>
              <p className="text-sm text-gray-600">
                Turn ideas into tested, scalable offerings with clear validation
                steps at each stage.
              </p>
            </div>
          </li>
          {showAllConsultancy && (
            <>
              <li className="flex">
                <div className="mr-4 text-brand-golden-yellow">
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">
                    Market & Customer Understanding
                  </h4>
                  <p className="text-sm text-gray-600">
                    Size markets, map segments, and translate customer needs
                    into positioning and go‑to‑market choices.
                  </p>
                </div>
              </li>
              <li className="flex">
                <div className="mr-4 text-brand-golden-yellow">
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Team & Organization</h4>
                  <p className="text-sm text-gray-600">
                    Clarify roles, responsibilities, and ways of working around
                    strategy, research, and product.
                  </p>
                </div>
              </li>
              <li className="flex">
                <div className="mr-4 text-brand-golden-yellow">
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold">Performance & Monitoring</h4>
                  <p className="text-sm text-gray-600">
                    Design focused KPIs, dashboards, and review routines so
                    leadership can track progress and act quickly.
                  </p>
                </div>
              </li>
            </>
          )}
        </ul>
        <button
          onClick={() => setShowAllConsultancy(!showAllConsultancy)}
          className="mt-4 text-brand-golden-yellow hover:text-brand-bright-blue font-semibold text-sm flex items-center gap-1 transition-colors"
        >
          {showAllConsultancy ? "View Less" : "View More"}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 transition-transform ${
              showAllConsultancy ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
);

// Research Products content
const researchProductsContent = (
  <div>
    <p className="text-lg mb-8">
      At KAPITA, we develop ready-made research products on high-demand sectors,
      offering businesses and investors cost-effective, data-driven insights
      without the time and expense of custom research.
    </p>

    <div className="bg-white p-6 mb-8">
      <h3 className="text-xl font-bold mb-4">
        Research Products Sponsored Research Products
      </h3>
      <p className="text-gray-700 mb-4">
        Partner with us! Partner with KAPITA to sponsor industry-leading
        research and gain both brand visibility and financial returns. Sponsors
        provide financial or resource support, and in return, their logo is
        featured on the report, positioning them as industry leaders. Plus, they
        earn a share of every sale, turning research into a strategic
        investment.
      </p>
    </div>

    <h3 className="text-xl font-bold mb-6">Our Available Research Products</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white p-6">
        <div className="h-40 bg-gray-200 mb-4 flex items-center justify-center">
          <span className="text-gray-500">Report Cover</span>
        </div>
        <h4 className="text-lg font-bold mb-2">
          Real Estate Marketing Agencies Report
        </h4>
        <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
          <li>
            Based on Q4 2024 data, examining the structure, roles, and
            operations of real estate marketing agencies in Iraq.
          </li>
          <li>
            Covers agency pricing, commission structures, competitive landscape,
            and marketing strategies.
          </li>
          <li>
            Ideal for developers, investors, and marketing professionals seeking
            insights into real estate promotion and sales dynamics.
          </li>
        </ul>
      </div>
      <div className="bg-white p-6">
        <div className="h-40 bg-gray-200 mb-4 flex items-center justify-center">
          <span className="text-gray-500">Report Cover</span>
        </div>
        <h4 className="text-lg font-bold mb-2">Residential Compounds Report</h4>
        <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
          <li>
            {`A comprehensive market research study Based on data collect in
            2024's 3rd quarter analyzing key aspects of the residential compound
            sector in Iraq.`}
          </li>
          <li>
            Offers detailed insights into geographic distribution, pricing
            dynamics, development trends, infrastructure services, and
            regulatory challenges.
          </li>
          <li>
            Will not cover newly launched projects, license applications, or
            terms and conditions with customers.
          </li>
        </ul>
      </div>
    </div>
  </div>
);

// Research Magazine content
const researchMagazineContent = (
  <div>
    <h3 className="text-2xl font-bold mb-6">Business LANDSCAPE</h3>
    <p className="text-lg mb-6">
      {`Business Landscape is a leading Iraqi publication by Kapita, dedicated to
      capturing critical developments in Iraq's private sector. The quarterly
      magazine, published in both Arabic and English, is accessible online and
      offline, reaching a wide spectrum of readers, including business leaders,
      investors, government officials, corporates, financial institutions,
      international organizations, and young professionals.`}
    </p>
    <p className="text-lg mb-8">
      Various issues have been released offering focused insights on key
      economic topics and industry sectors.
    </p>

    <div className="bg-white p-6">
      <h4 className="text-lg font-bold mb-4">Audience Breakdown:</h4>
      <p className="text-gray-700">
        Business leaders, investors, government officials, financial
        institutions, corporates, international organizations, and young
        professionals.
      </p>
    </div>
  </div>
);

// iDATA content
const iDataContent = (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
    <div>
      <h3 className="text-xl font-bold mb-6">Dashboard Development</h3>
      <ul className="space-y-4 text-gray-700">
        <li className="flex items-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2 text-kapita-3 flex-shrink-0"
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
          <span>
            Designing interactive, real-time dashboards to visualize key metrics
            and trends.
          </span>
        </li>
        <li className="flex items-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2 text-kapita-3 flex-shrink-0"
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
          <span>
            Custom dashboards for sectors like finance, entrepreneurship,
            healthcare, and real estate.
          </span>
        </li>
        <li className="flex items-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2 text-kapita-3 flex-shrink-0"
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
          <span>
            Enabling businesses, policymakers, and organizations to track and
            analyze data effortlessly.
          </span>
        </li>
      </ul>

      <h3 className="text-xl font-bold mt-8 mb-6">Data Analysis Services</h3>
      <ul className="space-y-4 text-gray-700">
        <li className="flex items-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2 text-kapita-3 flex-shrink-0"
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
          <span>
            Conducting quantitative and qualitative data analysis for actionable
            insights.
          </span>
        </li>
        <li className="flex items-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2 text-kapita-3 flex-shrink-0"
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
          <span>
            Applying predictive analytics, statistical modeling, and trend
            forecasting.
          </span>
        </li>
        <li className="flex items-start">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2 text-kapita-3 flex-shrink-0"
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
          <span>
            Delivering customized reports to enhance strategic planning and
            market understanding.
          </span>
        </li>
      </ul>
    </div>
    <div>
      <h3 className="text-xl font-bold mb-6">Data-Driven Content</h3>
      <ul className="mb-8 space-y-3 text-gray-700">
        <li className="font-medium">
          Diverse and Insightful Data-Driven Content
        </li>
        <li className="font-medium">
          User-Friendly Interface and Structured Categories
        </li>
        <li className="font-medium">Localized and Exclusive Market Insights</li>
        <li className="font-medium">
          Professional and Visually Engaging Presentation
        </li>
      </ul>

      <div className="mt-8 text-center md:text-left">
        <Link
          href="https://www.iraqidata.com/en"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-6 py-3 bg-kapita-3 text-white font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-kapita-3 focus:ring-offset-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
          Visit iDATA Platform
        </Link>
      </div>
    </div>
  </div>
);

export default function Services() {
  const [activeService, setActiveService] = useState("market-research");
  const [showAllConsultancy, setShowAllConsultancy] = useState(false);

  const getServiceContent = (serviceId: string) => {
    switch (serviceId) {
      case "market-research":
        return (
          <MarketResearchContent
            showAllConsultancy={showAllConsultancy}
            setShowAllConsultancy={setShowAllConsultancy}
          />
        );
      case "research-products":
        return researchProductsContent;
      case "research-magazine":
        return researchMagazineContent;
      case "idata":
        return iDataContent;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-kapita-1 text-white mt-16 md:mt-20 py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center">
          <h1 className="text-4xl font-bold mb-4">
            Our Services & Capabilities
          </h1>
          <p className="text-lg max-w-3xl mx-auto">
            Comprehensive research solutions designed to empower businesses with
            actionable insights
          </p>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="bg-gray-50 py-10">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services
              .filter((service) => !service.disabled)
              .map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`p-6 flex flex-col items-center text-center transition-all ${
                    activeService === service.id
                      ? "bg-white border-t-4 border-kapita-1"
                      : "bg-white hover:shadow-md"
                  }`}
                >
                  <div
                    className={`mb-4 ${
                      activeService === service.id
                        ? "text-kapita-1"
                        : "text-gray-600"
                    }`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </button>
              ))}
          </div>
        </div>
      </section>

      {/* Active Service Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <h2 className="text-3xl font-bold mb-10 text-center">
            {
              services
                .filter((s) => !s.disabled)
                .find((s) => s.id === activeService)?.title
            }
          </h2>
          {getServiceContent(activeService)}
        </div>
      </section>

      {/* Research Methodologies Section - Only show for Market Research Services */}
      {activeService === "market-research" && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Research Methodologies
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8">
                <h3 className="text-xl font-bold mb-4">Qualitative Research</h3>
                <p className="text-gray-700 mb-4">
                  We utilize qualitative research to gain deep, exploratory
                  insights through direct engagement with target audiences and
                  industry experts.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>In-Depth Interviews (IDIs):</strong> One-on-one
                      discussions with key stakeholders
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Key Informant Interviews (KIIs):</strong> Engaging
                      specialists and decision-makers
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Focus Groups:</strong> Gathering real-time feedback
                      through group discussions
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8">
                <h3 className="text-xl font-bold mb-4">
                  Data Collection Methods
                </h3>
                <p className="text-gray-700 mb-4">
                  {` Kapita's data collection approach ensures high accuracy, broad
                  reach, and flexibility.`}
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Online Data Collection:</strong> Surveys and digital
                      analytics
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Field Research & On-Ground Teams:</strong>{" "}
                      Nationwide coverage
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Web & Social Media Scraping:</strong> Extracting
                      insights from digital platforms
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Desk Research:</strong> Leveraging existing reports
                      and industry sources
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8">
                <h3 className="text-xl font-bold mb-4">Quantitative Research</h3>
                <p className="text-gray-700 mb-4">
                  We apply structured, statistical research techniques to collect
                  and analyze numerical data.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Surveys & Polls:</strong> Structured questionnaires
                      to measure opinions
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Market Sizing & Segmentation:</strong> Analyzing
                      market demand and demographics
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-medium mr-2">•</span>
                    <span>
                      <strong>Conjoint & Pricing Analysis:</strong> Identifying
                      optimal pricing strategies
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-kapita-1 text-white">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how our research services can help your
            organization make data-driven decisions.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-kapita-1 font-bold hover:bg-gray-100 transition"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </>
  );
}
