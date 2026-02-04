"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getAboutPageDataWithFallback } from "@/services/aboutPage";
import {
  aboutPageData as fallbackData,
  type TeamMember,
} from "@/data/about_data";
import { RichText } from "@/components/RichText";
import LoadingScreen from "@/components/LoadingScreen";

// Team Member Card Component with image error handling
function TeamMemberCard({ member }: { member: TeamMember }) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const hasImage = member.image && !imageError;

  return (
    <div className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="aspect-square bg-gray-200 relative overflow-hidden">
        {hasImage && (
          <Image
            src={
              typeof member.image === "string" ? member.image : member.image.url
            }
            alt={
              typeof member.image === "string"
                ? member.name
                : member.image.alt || member.name
            }
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
            onError={() => setImageError(true)}
            onLoad={() => setImageLoaded(true)}
          />
        )}
        {(!hasImage || !imageLoaded) && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
            <span className="text-gray-400">Photo</span>
          </div>
        )}
      </div>
      <div className="p-4 text-center">
        <h3 className="font-bold text-lg mb-1">{member.name}</h3>
        <p className="text-gray-600">{member.position}</p>
      </div>
    </div>
  );
}

export default function Page() {
  const [aboutData, setAboutData] = useState(fallbackData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAboutPageDataWithFallback();
        setAboutData(data);
      } catch (error) {
        console.error("Error fetching about data:", error);
        setAboutData(fallbackData);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  if (isLoading) {
    return <LoadingScreen loadingText="Loading about page..." />;
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-kapita-1 text-white mt-16 md:mt-20 py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center">
          <h1 className="text-4xl font-bold mb-4">{aboutData.hero.title}</h1>
          <p className="text-lg max-w-3xl mx-auto">{aboutData.hero.subtitle}</p>
        </div>
      </section>

      {/* KAPITA Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            {aboutData.overview.title}
          </h2>
          <div className="max-w-4xl mx-auto">
            {aboutData.overview.content ? (
              <RichText
                data={aboutData.overview.content}
                className="text-gray-700"
              />
            ) : (
              <>
                <p className="text-lg text-gray-700 mb-6">
                  {aboutData.overview.introText}
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  {aboutData.overview.servicesIntro}
                </p>
                <ul className="list-disc pl-6 mb-8 text-lg text-gray-700 space-y-2">
                  {aboutData.overview.services.map((service, index) => (
                    <li key={index}>
                      <strong>{service.name}:</strong> {service.description}
                    </li>
                  ))}
                </ul>
                <p className="text-lg text-gray-700">
                  {aboutData.overview.conclusionText}
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <h3 className="text-2xl font-bold mb-10 text-center">
            {aboutData.clientLogos.title}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {aboutData.clientLogos.logos.map((client, index) => (
              <div key={client.id || index} className="flex justify-center">
                {client.website ? (
                  <a
                    href={client.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-36 h-36 bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-kapita-1/40 overflow-hidden group"
                  >
                    <div className="w-full h-full p-6 flex items-center justify-center">
                      <Image
                        src={client.logo.url}
                        alt={client.logo.alt || client.name}
                        width={120}
                        height={120}
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="object-contain filter max-w-full max-h-full"
                      />
                    </div>
                  </a>
                ) : (
                  <div className="w-36 h-36 bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-kapita-1/40 overflow-hidden group">
                    <div className="w-full h-full p-6 flex items-center justify-center">
                      <Image
                        src={client.logo.url}
                        alt={client.logo.alt || client.name}
                        width={120}
                        height={120}
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="object-contain filter max-w-full max-h-full"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <h2 className="text-3xl font-bold mb-12 text-center">
            {aboutData.visionMissionValues.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {aboutData.visionMissionValues.items.map((item) => (
              <div
                key={item.id}
                className="bg-white p-8 flex flex-col items-center text-center h-full"
              >
                <div className="mb-6">
                  {item.image ? (
                    <div className="w-16 h-16 relative">
                      <Image
                        src={item.image.url}
                        alt={item.image.alt || item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-16 h-16 ${item.bgColor} flex items-center justify-center`}
                    >
                      {item.iconType === "vision" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className={`w-8 h-8 ${item.iconColor}`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      )}
                      {item.iconType === "mission" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className={`w-8 h-8 ${item.iconColor}`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      )}
                      {item.iconType === "values" && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          className={`w-8 h-8 ${item.iconColor}`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                          />
                        </svg>
                      )}
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-700 flex-1">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Leadership Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
          <h2 className="text-3xl font-bold mb-12 text-center">
            {aboutData.team.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {aboutData.team.members.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
