"use server";

import { getPayload } from "payload";
import config from "../../payload.config";
import { aboutPageData } from "@/data/about_data";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

/**
 * 📄 ABOUT PAGE DATA SERVICE
 *
 * This service handles fetching about page content from Payload CMS.
 * It includes fallback to static data if CMS data is not available.
 *
 * Features:
 * 1. 🔄 Fetches data from Payload CMS
 * 2. 🛡️ Fallback to static data if CMS fails
 * 3. 📊 Type-safe interfaces
 * 4. ⚡ Server-side execution
 */

export interface AboutPageCMS {
  id: string;
  heroTitle: string;
  heroSubtitle: string;
  overviewTitle: string;
  overviewContent: SerializedEditorState;
  clientLogosTitle: string;
  clientLogos?: Array<{
    logo: {
      url: string;
      alt?: string;
    };
    name?: string;
    website?: string;
    order: number;
    isActive: boolean;
  }>;
  visionMissionValuesTitle: string;
  visionMissionValuesItems: Array<{
    itemTitle: string;
    itemContent: string;
    iconType: "vision" | "mission" | "values";
    colorScheme: "kapita-1" | "kapita-2" | "kapita-3";
    image?: {
      url: string;
      alt?: string;
    };
  }>;
  teamTitle: string;
  teamMembers: Array<{
    memberName: string;
    memberPosition: string;
    memberImage?: {
      url: string;
      alt?: string;
    };
    memberOrder: number;
    isActive: boolean;
  }>;
  createdAt: string;
  updatedAt: string;
}

/**
 * Fetches about page data from Payload CMS
 * Returns the first (and should be only) about page document
 */
export async function getAboutPageData(): Promise<AboutPageCMS | null> {
  try {
    const payload = await getPayload({ config });

    const response = await payload.find({
      collection: "about-page",
      limit: 1, // Singleton - only one document should exist
    });

    if (response && response.docs && response.docs.length > 0) {
      const aboutData = response.docs[0] as unknown as AboutPageCMS;
      return aboutData;
    }

    return null;
  } catch (error) {
    console.error("❌ Error fetching about page data:", error);
    return null;
  }
}

/**
 * Gets about page data with fallback to static data
 * This ensures the page always has content to display
 */
export async function getAboutPageDataWithFallback() {
  try {
    const cmsData = await getAboutPageData();

    if (cmsData) {
      // Transform CMS data to match frontend expectations
      return {
        hero: {
          title: cmsData.heroTitle,
          subtitle: cmsData.heroSubtitle,
        },
        overview: {
          title: cmsData.overviewTitle,
          content: cmsData.overviewContent,
          // Keep fallback fields for backward compatibility with frontend
          introText: aboutPageData.overview.introText,
          servicesIntro: aboutPageData.overview.servicesIntro,
          services: aboutPageData.overview.services,
          conclusionText: aboutPageData.overview.conclusionText,
        },
        clientLogos: {
          title: cmsData.clientLogosTitle,
          logos: cmsData.clientLogos
            ? cmsData.clientLogos
                .filter((logo) => logo.isActive)
                .sort((a, b) => a.order - b.order)
                .map((logo, index) => ({
                  id: `about-logo-${index}`,
                  name: logo.name || "",
                  logo: logo.logo,
                  website: logo.website,
                  order: logo.order,
                  isActive: logo.isActive,
                }))
            : [],
        },
        visionMissionValues: {
          title: cmsData.visionMissionValuesTitle,
          items: cmsData.visionMissionValuesItems.map((item) => ({
            id: item.itemTitle.toLowerCase(),
            title: item.itemTitle,
            content: item.itemContent,
            iconType: item.iconType,
            image: item.image,
            bgColor: `bg-${item.colorScheme} bg-opacity-10`,
            iconColor: `text-${item.colorScheme}`,
          })),
        },
        team: {
          title: cmsData.teamTitle,
          members: cmsData.teamMembers
            .filter((member) => member.isActive)
            .sort((a, b) => a.memberOrder - b.memberOrder)
            .map((member, index) => ({
              id: index + 1,
              name: member.memberName,
              position: member.memberPosition,
              image: member.memberImage || `/images/team-${index + 1}.jpg`,
            })),
        },
      };
    }

    // Fallback to static data
    return aboutPageData;
  } catch (error) {
    console.error("❌ Error in getAboutPageDataWithFallback:", error);
    return aboutPageData;
  }
}
