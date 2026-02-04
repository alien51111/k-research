"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingIcon from "@/components/LoadingIcon";

interface Product {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  coverImage: string;
  tags: string[];
  price: string;
  publishDate: string;
  tableOfContents: string[];
  specifications: {
    pages: number;
    format: string;
    lastUpdated: string;
    languages: string[];
  };
}

// Sample product data (in a real app, this would come from an API or database)
const productsData = [
  {
    id: 1,
    title: "Real Estate Marketing Agencies Report",
    description:
      "Based on Q4 2024 data, examining the structure, roles, and operations of real estate marketing agencies in Iraq.",
    fullDescription: `
      <p>This comprehensive report provides an in-depth analysis of real estate marketing agencies in Iraq based on data collected in Q4 2024. It examines the evolving structure, diverse roles, and operational dynamics of these agencies in Iraq's growing property market.</p>
      
      <h3>Key Areas Covered:</h3>
      <ul>
        <li>Agency pricing models and commission structures across different regions</li>
        <li>Competitive landscape analysis with market share distribution</li>
        <li>Digital marketing strategies and technological adoption</li>
        <li>Customer acquisition and retention methodologies</li>
        <li>Regulatory compliance and industry standards</li>
        <li>Market challenges and future growth opportunities</li>
      </ul>
      
      <p>This report is ideal for property developers, investors, marketing professionals, and policy makers seeking detailed insights into how real estate is promoted and sold in Iraq's dynamic market.</p>
      
      <p>Our research team conducted extensive interviews with agency principals, analyzed transaction data, and surveyed consumers to provide a comprehensive view of this critical sector.</p>
    `,
    image: "/images/product-1.jpg",
    coverImage: "/images/product-1-cover.jpg",
    tags: ["Real Estate", "Marketing", "Agency", "Sales"],
    price: "$299",
    publishDate: "June 2024",
    tableOfContents: [
      "Executive Summary",
      "Research Methodology",
      "Market Overview",
      "Agency Structure and Operations",
      "Digital Transformation",
      "Pricing Models and Commissions",
      "Competitive Landscape",
      "Regional Analysis",
      "Future Outlook",
      "Recommendations",
    ],
    specifications: {
      pages: 120,
      format: "PDF & Print",
      lastUpdated: "June 15, 2024",
      languages: ["English", "Arabic"],
    },
  },
  {
    id: 2,
    title: "Residential Compounds Report",
    description:
      "A comprehensive market research study analyzing key aspects of the residential compound sector in Iraq from 2024's 3rd quarter.",
    fullDescription: `
      <p>This comprehensive market research study provides a detailed analysis of the residential compound sector in Iraq based on data collected during the 3rd quarter of 2024.</p>
      
      <h3>Key Areas Covered:</h3>
      <ul>
        <li>Geographic distribution of residential compounds across major Iraqi cities</li>
        <li>Pricing dynamics and investment returns analysis</li>
        <li>Development trends and architectural innovations</li>
        <li>Infrastructure services and amenities benchmarking</li>
        <li>Regulatory frameworks and compliance challenges</li>
        <li>Market demand patterns and consumer preferences</li>
      </ul>
      
      <p>This report is perfect for real estate developers, investors, urban planners, and policy makers who need immediate access to structured market intelligence without conducting further data collection.</p>
      
      <p>Our research methodology includes site visits, developer interviews, and comprehensive data analysis to provide actionable insights for stakeholders in this growing sector.</p>
    `,
    image: "/images/product-2.jpg",
    coverImage: "/images/product-2-cover.jpg",
    tags: ["Real Estate", "Residential", "Housing", "Development"],
    price: "$349",
    publishDate: "May 2024",
    tableOfContents: [
      "Executive Summary",
      "Research Methodology",
      "Market Overview",
      "Geographic Analysis",
      "Pricing Structures",
      "Architectural Trends",
      "Infrastructure & Amenities",
      "Regulatory Environment",
      "Consumer Preferences",
      "Future Outlook",
    ],
    specifications: {
      pages: 145,
      format: "PDF & Print",
      lastUpdated: "May 10, 2024",
      languages: ["English", "Arabic"],
    },
  },
  {
    id: 3,
    title: "E-commerce Landscape in Iraq",
    description:
      "Analysis of the growing e-commerce sector, consumer behavior, and digital retail trends in Iraq.",
    fullDescription: `
      <p>This detailed analysis examines the rapidly evolving e-commerce sector in Iraq, providing insights into changing consumer behaviors, emerging digital retail trends, and market opportunities.</p>
      
      <h3>Key Areas Covered:</h3>
      <ul>
        <li>Market size and growth projections through 2030</li>
        <li>Consumer demographics, preferences, and online shopping habits</li>
        <li>Payment systems and logistics infrastructure analysis</li>
        <li>Mobile commerce adoption and smartphone penetration impact</li>
        <li>Regulatory environment and policy challenges</li>
        <li>Competitive landscape of major platforms and retailers</li>
      </ul>
      
      <p>This report is essential for e-commerce businesses, digital marketers, investors, and traditional retailers looking to understand and capitalize on Iraq's digital transformation in retail.</p>
      
      <p>Our comprehensive research combines consumer surveys, platform analytics, and expert interviews to provide a 360-degree view of the sector's current state and future direction.</p>
    `,
    image: "/images/product-3.jpg",
    coverImage: "/images/product-3-cover.jpg",
    tags: ["E-commerce", "Digital", "Retail", "Consumer"],
    price: "$249",
    publishDate: "April 2024",
    tableOfContents: [
      "Executive Summary",
      "Research Methodology",
      "Market Overview & Size",
      "Consumer Behavior Analysis",
      "Payment Ecosystem",
      "Logistics & Fulfillment",
      "Mobile Commerce Trends",
      "Regulatory Framework",
      "Competitive Analysis",
      "Future Projections",
    ],
    specifications: {
      pages: 95,
      format: "PDF & Print",
      lastUpdated: "April 8, 2024",
      languages: ["English", "Arabic"],
    },
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch this data from an API
    const productId = params.id ? parseInt(params.id as string) : 0;
    const foundProduct = productsData.find((p) => p.id === productId);

    if (foundProduct) {
      setProduct(foundProduct);
    }

    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <LoadingIcon />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 mt-10 md:mt-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-6">Product Not Found</h1>
          <p className="text-gray-600 mb-8">
            The product you are looking for could not be found. It may have been
            removed or the URL might be incorrect.
          </p>
          <Link
            href="/products"
            className="inline-block px-6 py-3 bg-kapita-2 text-white font-medium hover:bg-opacity-90 transition"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-kapita-2 py-12 text-white mt-10 md:mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-start max-w-5xl">
            <div className="mb-4">
              <Link
                href="/products"
                className="inline-flex items-center text-white hover:underline"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Back to Products
              </Link>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {product.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1 bg-white bg-opacity-20 text-kapita-2"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <p className="text-xl max-w-3xl">{product.description}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Product Details */}
            <div className="lg:col-span-2">
              <div className="aspect-video bg-gray-200 mb-8 relative">
                {/* Replace with actual image */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                  <span className="text-gray-500">Product Cover Image</span>
                </div>
              </div>

              <div
                className="prose max-w-none mb-12"
                dangerouslySetInnerHTML={{ __html: product.fullDescription }}
              />

              <div className="border-t border-gray-200 pt-8 mt-8">
                <h2 className="text-2xl font-bold mb-6">Table of Contents</h2>
                <ol className="list-decimal pl-5 space-y-2">
                  {product.tableOfContents.map(
                    (item: string, index: number) => (
                      <li key={index} className="text-gray-700">
                        {item}
                      </li>
                    )
                  )}
                </ol>
              </div>
            </div>

            {/* Right Column - Purchase Info */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 sticky top-24">
                <div className="text-3xl font-bold text-kapita-2 mb-3">
                  {product.price}
                </div>
                <div className="text-gray-600 mb-6">
                  Published: {product.publishDate}
                </div>

                <button className="w-full bg-kapita-2 text-white py-3 px-6 font-medium hover:bg-opacity-90 transition mb-4">
                  Purchase Report
                </button>
                <button className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-6 font-medium hover:bg-gray-50 transition mb-8">
                  Download Sample
                </button>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="font-bold text-lg mb-4">Specifications</h3>
                  <ul className="space-y-3">
                    <li className="flex justify-between">
                      <span className="text-gray-600">Pages:</span>
                      <span className="font-medium">
                        {product.specifications.pages}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600">Format:</span>
                      <span className="font-medium">
                        {product.specifications.format}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600">Last Updated:</span>
                      <span className="font-medium">
                        {product.specifications.lastUpdated}
                      </span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-gray-600">Languages:</span>
                      <span className="font-medium">
                        {product.specifications.languages.join(", ")}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-gray-200 pt-6 mt-6">
                  <h3 className="font-bold text-lg mb-4">Have Questions?</h3>
                  <p className="text-gray-600 mb-4">
                    Contact our research team for more information about this
                    report.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block text-kapita-2 font-medium hover:underline"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Related Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productsData
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="bg-white border border-gray-100 hover:border-kapita-2 transition-colors duration-300 group"
                >
                  <div className="aspect-video bg-gray-200 relative overflow-hidden">
                    {/* Replace with actual image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-gray-500">Report Cover</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-kapita-2 transition-colors duration-300">
                      {relatedProduct.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {relatedProduct.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-kapita-2 font-bold">
                        {relatedProduct.price}
                      </span>
                      <Link
                        href={`/products/${relatedProduct.id}`}
                        className="text-kapita-2 font-medium hover:underline"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
