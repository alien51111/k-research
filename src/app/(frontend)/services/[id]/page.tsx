"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import LoadingIcon from "@/components/LoadingIcon";

// Sample services data (in a real app, this would come from an API or database)
const servicesData = [
  {
    id: 1,
    title: "Business Advisory",
    description:
      "Strategic business advisory services tailored to the Iraqi market and regional business landscape.",
    fullDescription: `
      <p>Our Business Advisory service offers comprehensive strategic guidance to companies navigating the complex Iraqi business landscape. We combine local market expertise with international best practices to help businesses overcome challenges and capitalize on opportunities.</p>
      
      <h3>Our Advisory Approach Includes:</h3>
      <ul>
        <li>Strategic planning and market entry strategies</li>
        <li>Business model optimization for the local context</li>
        <li>Operational improvement and efficiency enhancement</li>
        <li>Risk assessment and mitigation strategies</li>
        <li>Change management and organizational development</li>
        <li>Partnership and alliance structuring</li>
      </ul>
      
      <p>Our team of experienced advisors has supported businesses across multiple sectors in Iraq, including energy, retail, financial services, telecommunications, and manufacturing. We bring practical insights and actionable recommendations to help your business succeed in this challenging but rewarding market.</p>
      
      <p>Whether you're an international company looking to enter Iraq or a local business seeking to optimize your operations and growth strategy, our advisory services will provide you with the insights and guidance needed to achieve your business objectives.</p>
    `,
    icon: "chart-line",
    image: "/images/service-1.jpg",
    benefits: [
      "Access to local market insights and business networks",
      "Reduced risk through informed decision-making",
      "Accelerated time-to-market and business development",
      "Strategic alignment with local business practices",
      "Identification of growth opportunities and optimization potential",
    ],
    process: [
      {
        title: "Initial Assessment",
        description:
          "We conduct a thorough assessment of your business objectives, current operations, and market position to understand your unique challenges and opportunities.",
      },
      {
        title: "Strategic Analysis",
        description:
          "Our team analyzes market conditions, competitive landscape, regulatory environment, and internal capabilities to identify strategic options.",
      },
      {
        title: "Recommendation Development",
        description:
          "We develop tailored recommendations and actionable strategies based on our analysis and aligned with your business goals.",
      },
      {
        title: "Implementation Support",
        description:
          "We provide ongoing support during the implementation phase, helping you navigate challenges and adjust strategies as needed.",
      },
      {
        title: "Performance Monitoring",
        description:
          "We help establish key performance indicators and monitoring mechanisms to track progress and measure success.",
      },
    ],
    caseStudies: [
      {
        title: "International Retail Chain Market Entry",
        description:
          "Guided a major international retail chain through market entry, resulting in successful establishment of operations in three major Iraqi cities within 18 months.",
      },
      {
        title: "Local Manufacturing Business Turnaround",
        description:
          "Helped a struggling local manufacturing business optimize operations and restructure finances, resulting in a 35% increase in profitability within one year.",
      },
    ],
  },
  {
    id: 2,
    title: "Market Research",
    description:
      "In-depth market research and analysis to inform business decisions and strategy development in the Iraqi market.",
    fullDescription: `
      <p>Our Market Research service provides businesses with data-driven insights into the Iraqi market dynamics, consumer behavior, competitive landscape, and industry trends. We conduct rigorous research using both primary and secondary methodologies to deliver actionable intelligence that informs strategic decision-making.</p>
      
      <h3>Our Research Capabilities Include:</h3>
      <ul>
        <li>Market size and segmentation analysis</li>
        <li>Consumer behavior and preference studies</li>
        <li>Competitive intelligence and benchmarking</li>
        <li>Distribution channel assessment</li>
        <li>Pricing analysis and strategy</li>
        <li>Brand perception and positioning research</li>
      </ul>
      
      <p>We employ a mix of quantitative and qualitative research methodologies, including surveys, focus groups, interviews, mystery shopping, and desk research. Our research team has extensive experience conducting field research across Iraq's diverse regions and demographic segments.</p>
      
      <p>Each research project is customized to address your specific business questions and information needs. We work closely with you to define research objectives, design appropriate methodologies, and translate findings into strategic recommendations.</p>
    `,
    icon: "magnifying-glass-chart",
    image: "/images/service-2.jpg",
    benefits: [
      "Evidence-based decision making with reliable market data",
      "Deep understanding of consumer preferences and behaviors",
      "Clear competitive positioning and differentiation opportunities",
      "Identification of market gaps and unmet needs",
      "Risk mitigation through market testing and validation",
    ],
    process: [
      {
        title: "Research Design",
        description:
          "We work with you to define research objectives, scope, methodology, and deliverables tailored to your specific information needs.",
      },
      {
        title: "Data Collection",
        description:
          "Our field researchers collect data through surveys, interviews, focus groups, or other appropriate methodologies.",
      },
      {
        title: "Analysis & Interpretation",
        description:
          "We analyze the collected data using statistical tools and qualitative analysis techniques to extract meaningful insights.",
      },
      {
        title: "Insights Development",
        description:
          "We transform raw data into actionable insights, identifying patterns, trends, and strategic implications.",
      },
      {
        title: "Strategic Recommendations",
        description:
          "We develop clear recommendations based on the research findings to guide your business decisions and strategy.",
      },
    ],
    caseStudies: [
      {
        title: "FMCG Product Launch Research",
        description:
          "Conducted comprehensive market and consumer research for a multinational FMCG company, leading to successful product adaptation and launch in the Iraqi market.",
      },
      {
        title: "Banking Sector Customer Experience Study",
        description:
          "Designed and implemented an in-depth study of customer experience in Iraq's retail banking sector, identifying key satisfaction drivers and improvement opportunities.",
      },
    ],
  },
  {
    id: 3,
    title: "Digital Transformation",
    description:
      "Comprehensive digital transformation services to help businesses modernize operations and leverage technology for competitive advantage.",
    fullDescription: `
      <p>Our Digital Transformation service helps businesses in Iraq embrace technological innovation to enhance efficiency, improve customer experience, and create new value. We guide organizations through the entire transformation journey, from strategy development to implementation and change management.</p>
      
      <h3>Our Digital Transformation Offerings Include:</h3>
      <ul>
        <li>Digital strategy development and roadmap planning</li>
        <li>Business process digitization and automation</li>
        <li>Customer experience transformation</li>
        <li>Data analytics and business intelligence implementation</li>
        <li>Digital marketing and e-commerce enablement</li>
        <li>Technology selection and implementation support</li>
      </ul>
      
      <p>We understand the unique challenges of digital transformation in the Iraqi context, including infrastructure limitations, talent availability, and cultural factors. Our approach balances ambitious innovation with practical implementation considerations to ensure sustainable results.</p>
      
      <p>Our digital transformation consultants combine business strategy expertise with technical knowledge to bridge the gap between business objectives and technology solutions. We work collaboratively with your team to build internal capabilities and ensure long-term transformation success.</p>
    `,
    icon: "network-wired",
    image: "/images/service-3.jpg",
    benefits: [
      "Increased operational efficiency and cost reduction",
      "Enhanced customer experience and engagement",
      "Data-driven decision making capabilities",
      "Improved agility and adaptation to market changes",
      "New revenue streams and business model innovation",
    ],
    process: [
      {
        title: "Digital Maturity Assessment",
        description:
          "We evaluate your current digital capabilities, technologies, and processes to establish a baseline and identify transformation priorities.",
      },
      {
        title: "Strategy Development",
        description:
          "We develop a comprehensive digital transformation strategy aligned with your business objectives, market context, and organizational capabilities.",
      },
      {
        title: "Solution Design",
        description:
          "We design specific digital solutions and process changes to address priority areas, considering technology, people, and process dimensions.",
      },
      {
        title: "Implementation Planning",
        description:
          "We create a phased implementation roadmap with clear milestones, resource requirements, and success metrics.",
      },
      {
        title: "Change Management",
        description:
          "We support the organizational change process through communication, training, and stakeholder engagement to ensure adoption and sustainability.",
      },
    ],
    caseStudies: [
      {
        title: "Retail Chain Omnichannel Transformation",
        description:
          "Guided a leading Iraqi retail chain through implementation of integrated omnichannel capabilities, resulting in 28% sales growth and improved customer retention.",
      },
      {
        title: "Manufacturing Company Operational Digitization",
        description:
          "Helped a manufacturing company digitize production processes and implement IoT-enabled monitoring, leading to 22% efficiency improvement and reduced downtime.",
      },
    ],
  },
];

// Define the Service type
interface Service {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  icon: string;
  image: string;
  benefits: string[];
  process: { title: string; description: string }[];
  caseStudies: { title: string; description: string }[];
}

export default function ServiceDetailPage() {
  const params = useParams();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch this data from an API
    const serviceId = params.id ? parseInt(params.id as string) : 0;
    const foundService = servicesData.find((s) => s.id === serviceId);

    if (foundService) {
      setService(foundService as Service);
    }

    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 py-16">
        <div className="flex justify-center items-center h-64">
          <LoadingIcon />
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-6">Service Not Found</h1>
          <p className="text-gray-600 mb-8">
            The service you are looking for could not be found. It may have been
            removed or the URL might be incorrect.
          </p>
          <Link
            href="/services"
            className="inline-block px-6 py-3 bg-kapita-3 text-white font-medium hover:bg-opacity-90 transition"
          >
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-kapita-3 py-16 text-white">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="flex flex-col items-start max-w-5xl">
            <div className="mb-4">
              <Link
                href="/services"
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
                Back to Services
              </Link>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              {service.title}
            </h1>
            <p className="text-xl max-w-3xl">{service.description}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content - Left Side */}
            <div className="lg:col-span-2">
              <div className="aspect-video bg-gray-200 mb-8 relative">
                {/* Replace with actual image */}
                <div className="absolute inset-0 flex items-center justify-center bg-gray-300">
                  <span className="text-gray-500">Service Image</span>
                </div>
              </div>

              <div
                className="prose max-w-none mb-12"
                dangerouslySetInnerHTML={{ __html: service.fullDescription }}
              />

              {/* Service Process */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-8">Our Process</h2>
                <div className="space-y-8">
                  {service.process.map((step, index) => (
                    <div key={index} className="flex">
                      <div className="flex-shrink-0 mr-6">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-kapita-3 text-white font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Case Studies */}
              <div>
                <h2 className="text-2xl font-bold mb-8">Case Studies</h2>
                <div className="space-y-6">
                  {service.caseStudies.map((caseStudy, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 p-6 border-l-4 border-kapita-3"
                    >
                      <h3 className="text-xl font-bold mb-2">
                        {caseStudy.title}
                      </h3>
                      <p className="text-gray-600">{caseStudy.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Right Side */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 sticky top-24">
                <h3 className="font-bold text-xl mb-6">Key Benefits</h3>
                <ul className="space-y-4 mb-8">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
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
                      <div className="text-gray-700">{benefit}</div>
                    </li>
                  ))}
                </ul>

                <div className="mb-8">
                  <h3 className="font-bold text-xl mb-6">
                    Ready to Get Started?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Contact us today to discuss how our {service.title} service
                    can help your business succeed in Iraq.
                  </p>
                  <Link
                    href="/contact"
                    className="block w-full bg-kapita-3 text-white text-center py-3 px-6 font-medium hover:bg-opacity-90 transition"
                  >
                    Contact Us
                  </Link>
                </div>

                <div className="bg-white border border-gray-200 p-6">
                  <h3 className="font-bold text-xl mb-4">
                    Need More Information?
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Download our detailed service brochure to learn more about
                    our approach, methodologies, and success stories.
                  </p>
                  <button className="w-full border border-kapita-3 text-kapita-3 py-3 px-6 font-medium hover:bg-kapita-3 hover:text-white transition">
                    Download Brochure
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <h2 className="text-2xl font-bold mb-8">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesData
              .filter((s) => s.id !== service.id)
              .map((relatedService) => (
                <div
                  key={relatedService.id}
                  className="bg-white border border-gray-100 hover:border-kapita-3 transition-colors duration-300 group"
                >
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-kapita-3 transition-colors duration-300">
                      {relatedService.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {relatedService.description}
                    </p>
                    <Link
                      href={`/services/${relatedService.id}`}
                      className="inline-flex items-center text-kapita-3 font-medium hover:underline"
                    >
                      Learn More
                      <svg
                        className="w-5 h-5 ml-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
