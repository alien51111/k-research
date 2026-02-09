// Basic types for the application
export interface Hero {
  id: number;
  title: string;
  description: string;
  image: {
    url: string;
  };
}

export interface ResearchArticle {
  id: number;
  title: string;
  description: string;
  slug: string;
  body: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  thumbnail?: {
    url: string;
    width?: number;
    height?: number;
  };
  category?: {
    name: string;
    slug: string;
  } | null;
  // Optional pricing badge for publications, controlled from the CMS
  // Expected values: "free" or "for sale"
  badge?: "free" | "for sale" | null;
  tags?: ResearchTag[];
}

export interface ResearchTag {
  id: number;
  name: string;
  slug: string;
}

export interface ReportArticle {
  id: number;
  title: string;
  description: string;
  slug: string;
  body: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  thumbnail?: {
    url: string;
    width?: number;
    height?: number;
  };
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon_name: string;
  featured: boolean;
  slug: string;
  body: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  thumbnail?: {
    url: string;
    width?: number;
    height?: number;
  };
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  publishDate: string;
  tableOfContents: string[];
  specifications: {
    pages: number;
    format: string;
    lastUpdated: string;
    languages: string[];
  };
}
