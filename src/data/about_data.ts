/**
 * 📄 ABOUT PAGE STATIC DATA
 *
 * This file contains all the static content from the about page
 * organized by sections for easy migration to Payload CMS.
 *
 * Structure mirrors the page layout:
 * - Hero Section
 * - Overview Section
 * - Client Logos Section
 * - Vision/Mission/Values Section
 * - Team Section
 */

import { ClientLogo } from "@/services/clientLogos";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  image:
    | string
    | {
        url: string;
        alt?: string;
      };
}

export interface VisionMissionValue {
  id: string;
  title: string;
  content: string;
  iconType: "vision" | "mission" | "values";
  bgColor: string;
  iconColor: string;
  image?: {
    url: string;
    alt?: string;
  };
}

export interface AboutPageData {
  // Hero Section
  hero: {
    title: string;
    subtitle: string;
  };

  // Overview Section
  overview: {
    title: string;
    content?: SerializedEditorState;
    introText: string;
    servicesIntro: string;
    services: Array<{
      name: string;
      description: string;
    }>;
    conclusionText: string;
  };

  // Client Logos Section
  clientLogos: {
    title: string;
    logos: ClientLogo[];
  };

  // Vision/Mission/Values Section
  visionMissionValues: {
    title: string;
    items: VisionMissionValue[];
  };

  // Team Section
  team: {
    title: string;
    members: TeamMember[];
  };
}

export const aboutPageData: AboutPageData = {
  // Hero Section Data
  hero: {
    title: "About KAPITA Research",
    subtitle:
      "Empowering businesses and organizations with data-driven insights in Iraq",
  },

  // Overview Section Data
  overview: {
    title: "KAPITA Overview",
    introText:
      "KAPITA Research, a specialized Arm of KAPITA Business Hub committed to promoting a culture of data-driven decision-making in Iraq. Leveraging our extensive local expertise, verified data, and robust networks, we empower businesses, investors, policymakers, and organizations to successfully navigate and thrive within Iraq's dynamic market.",
    servicesIntro:
      "We offer comprehensive research solutions designed around our clients' specific objectives, including:",
    services: [
      {
        name: "Research as a Service",
        description: "Customized research tailored to individual client needs.",
      },
      {
        name: "Research as a Product",
        description:
          "Ready-made, structured market intelligence reports across key sectors.",
      },
      {
        name: "Iraqi Data Platform (iData)",
        description:
          "Interactive dashboards, advanced data analysis, and collaborative data-driven projects.",
      },
      {
        name: "Business Landscape Magazine",
        description:
          "A leading quarterly publication covering private sector developments, investment trends, and entrepreneurship.",
      },
    ],
    conclusionText:
      "Our experienced team of researchers, analysts, and data visualization specialists apply rigorous qualitative and quantitative methodologies, ensuring accuracy, relevance, and actionable insights. At KAPITA Research, we pride ourselves on personalized service, aligning closely with each client's strategic objectives.",
  },

  // Client Logos Section Data
  clientLogos: {
    title: "Some of Our Clients",
    logos: [],
  },

  // Vision/Mission/Values Section Data
  visionMissionValues: {
    title: "Vision, Mission & Values",
    items: [
      {
        id: "vision",
        title: "VISION",
        content:
          "To deliver high-quality research and data solutions that facilitate data-driven decision-making for our clients and the Iraqi community.",
        iconType: "vision",
        bgColor: "bg-kapita-1 bg-opacity-10",
        iconColor: "text-kapita-1",
      },
      {
        id: "mission",
        title: "MISSION",
        content:
          "Empowering Iraq with data-driven decision-making by providing trusted local insights, analytics, and research for businesses and communities.",
        iconType: "mission",
        bgColor: "bg-kapita-2 bg-opacity-10",
        iconColor: "text-kapita-2",
      },
      {
        id: "values",
        title: "VALUES",
        content:
          "Driven by excellence and innovation, we deliver quality and sustainable solutions while empowering clients through adaptability and collaboration.",
        iconType: "values",
        bgColor: "bg-kapita-3 bg-opacity-10",
        iconColor: "text-kapita-3",
      },
    ],
  },

  // Team Section Data
  team: {
    title: "Team & Leadership",
    members: [
      {
        id: 1,
        name: "Ahmed Ali",
        position: "CEO",
        image: "/images/team-1.jpg",
      },
      {
        id: 2,
        name: "Sarah Mohammed",
        position: "Research Director",
        image: "/images/team-2.jpg",
      },
      {
        id: 3,
        name: "Omar Khalid",
        position: "Data Analyst",
        image: "/images/team-3.jpg",
      },
      {
        id: 4,
        name: "Fatima Hassan",
        position: "Market Researcher",
        image: "/images/team-4.jpg",
      },
      {
        id: 5,
        name: "Zainab Ibrahim",
        position: "Content Specialist",
        image: "/images/team-5.jpg",
      },
      {
        id: 6,
        name: "Mustafa Saeed",
        position: "Business Analyst",
        image: "/images/team-6.jpg",
      },
      {
        id: 7,
        name: "Noor Jasim",
        position: "Research Analyst",
        image: "/images/team-7.jpg",
      },
      {
        id: 8,
        name: "Yousif Ali",
        position: "Market Intelligence Specialist",
        image: "/images/team-8.jpg",
      },
      {
        id: 9,
        name: "Layla Mahmoud",
        position: "Data Visualization Expert",
        image: "/images/team-9.jpg",
      },
      {
        id: 10,
        name: "Kareem Hussein",
        position: "Senior Researcher",
        image: "/images/team-10.jpg",
      },
      {
        id: 11,
        name: "Mariam Jaafar",
        position: "Industry Analyst",
        image: "/images/team-11.jpg",
      },
      {
        id: 12,
        name: "Hassan Ahmed",
        position: "Economic Researcher",
        image: "/images/team-12.jpg",
      },
      {
        id: 13,
        name: "Aisha Salim",
        position: "Research Coordinator",
        image: "/images/team-13.jpg",
      },
      {
        id: 14,
        name: "Jafar Mohammed",
        position: "Investment Analyst",
        image: "/images/team-14.jpg",
      },
    ],
  },
};
