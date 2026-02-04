"use client";

import { useState } from "react";
import Link from "next/link";

// Sample products data
const products = [
  {
    id: 1,
    title: "Real Estate Marketing Agencies Report",
    description:
      "Based on Q4 2024 data, examining the structure, roles, and operations of real estate marketing agencies in Iraq.",
    image: "/images/product-1.jpg",
    tags: ["Real Estate", "Marketing", "Agency", "Sales"],
    price: "$299",
    publishDate: "June 2024",
  },
  {
    id: 2,
    title: "Residential Compounds Report",
    description:
      "A comprehensive market research study analyzing key aspects of the residential compound sector in Iraq from 2024's 3rd quarter.",
    image: "/images/product-2.jpg",
    tags: ["Real Estate", "Residential", "Housing", "Development"],
    price: "$349",
    publishDate: "May 2024",
  },
  {
    id: 3,
    title: "E-commerce Landscape in Iraq",
    description:
      "Analysis of the growing e-commerce sector, consumer behavior, and digital retail trends in Iraq.",
    image: "/images/product-3.jpg",
    tags: ["E-commerce", "Digital", "Retail", "Consumer"],
    price: "$249",
    publishDate: "April 2024",
  },
  {
    id: 4,
    title: "Banking & Financial Services Report",
    description:
      "In-depth analysis of Iraq's banking sector, financial services landscape, and fintech developments.",
    image: "/images/product-4.jpg",
    tags: ["Banking", "Finance", "Fintech", "Investment"],
    price: "$399",
    publishDate: "March 2024",
  },
  {
    id: 5,
    title: "Telecommunications Market Report",
    description:
      "Comprehensive overview of Iraq's telecommunications industry, infrastructure, competition, and future outlook.",
    image: "/images/product-5.jpg",
    tags: ["Telecom", "Communications", "Technology", "Mobile"],
    price: "$349",
    publishDate: "February 2024",
  },
  {
    id: 6,
    title: "Food & Beverage Industry Analysis",
    description:
      "Detailed market analysis of Iraq's food and beverage sector, consumer preferences, and investment opportunities.",
    image: "/images/product-6.jpg",
    tags: ["Food", "Beverage", "Retail", "Consumer"],
    price: "$299",
    publishDate: "January 2024",
  },
];

// Extract all unique tags
const allTags = Array.from(
  new Set(products.flatMap((product) => product.tags))
);

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Handle tag selection
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Filter products based on search term and selected tags
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => product.tags.includes(tag));

    return matchesSearch && matchesTags;
  });

  return (
    <>
      {/* Page Header */}
      <section className="bg-kapita-2 text-white py-16 mt-10 md:mt-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Research Products</h1>
          <p className="text-lg max-w-3xl mx-auto">
            Ready-made industry reports providing in-depth market intelligence
            on high-demand sectors
          </p>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div className="w-full md:w-1/3">
              <label
                htmlFor="search"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Search by keyword
              </label>
              <input
                type="text"
                id="search"
                className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-kapita-2 focus:border-transparent"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="w-full md:w-2/3">
              <div className="flex flex-col">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Filter by tag
                </label>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 text-sm rounded-none transition ${
                        selectedTags.includes(tag)
                          ? "bg-kapita-2 text-white"
                          : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-2 text-gray-600">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"} found
          </div>
        </div>
      </section>

      {/* Products Display */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border-t-4 border-kapita-2"
                >
                  <div className="aspect-video bg-gray-200 relative">
                    {/* Placeholder for product image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-gray-500">Report Cover</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3">{product.title}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs px-2 py-1 bg-gray-100 text-gray-700"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-kapita-2 font-bold text-lg">
                          {product.price}
                        </span>
                        <span className="text-sm text-gray-500 ml-2">
                          • {product.publishDate}
                        </span>
                      </div>
                      <Link
                        href={`/products/${product.id}`}
                        className="text-kapita-2 font-medium hover:underline"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-gray-600">
                {` Try adjusting your search or filter criteria to find what you're
                looking for.`}
              </p>
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  className="mt-4 px-4 py-2 bg-kapita-2 text-white"
                >
                  Clear Filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Featured Partner Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Partner with Us to Create Research Products
          </h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-700 mb-8">
              Partner with KAPITA to sponsor industry-leading research and gain
              both brand visibility and financial returns. Sponsors provide
              financial or resource support, and in return, their logo is
              featured on the report, positioning them as industry leaders.
            </p>
            <Link
              href="/contact"
              className="inline-block px-6 py-3 bg-kapita-2 text-white font-medium hover:bg-opacity-90 transition"
            >
              Become a Research Partner
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
