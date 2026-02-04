"use client";

import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/types";

const services: Service[] = [
  {
    id: 1,
    title: "Market Research",
    description:
      "Custom research solutions to support strategic decision-making with reliable data and actionable insights.",
    icon_name: "market_research",
    featured: true,
    slug: "market-research",
    body: "",
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    thumbnail: {
      url: "/images/services/market-research.jpg",
    },
  },
  {
    id: 2,
    title: "Data Analysis",
    description:
      "Transform complex data into clear, actionable intelligence to drive your business strategy and growth.",
    icon_name: "data_analysis",
    featured: true,
    slug: "data-analysis",
    body: "",
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    thumbnail: {
      url: "/images/services/data-analysis.jpg",
    },
  },
  {
    id: 3,
    title: "Industry Reports",
    description:
      "Comprehensive sector analysis providing deep insights into market trends, opportunities and challenges.",
    icon_name: "industry_reports",
    featured: true,
    slug: "industry-reports",
    body: "",
    publishedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    thumbnail: {
      url: "/images/services/industry-reports.jpg",
    },
  },
];

export default function FeaturedServices() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive market research and analysis services to
            help businesses make informed decisions and achieve sustainable
            growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white  shadow-lg overflow-hidden transition-transform hover:scale-105"
            >
              {service.thumbnail && (
                <div className="relative h-48">
                  <Image
                    src={service.thumbnail.url}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1210px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-block bg-kapita-2 text-white px-6 py-2 font-medium hover:bg-opacity-90 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block bg-kapita-1 text-white px-8 py-3  font-medium hover:bg-opacity-90 transition"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
