export interface ResearchArticle {
  id: string | number;
  documentId?: string;
  title: string;
  description: string;
  short_description?: string;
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
  };
  tags?: Array<{
    id: string | number;
    name: string;
    slug: string;
  }>;
  research_tags?: {
    data: Array<{
      id: string | number;
      attributes: {
        name: string;
        slug: string;
      };
    }>;
  };
  authors?: {
    data: Array<{
      id: string | number;
      attributes: {
        name: string;
        role?: string;
      };
    }>;
  };
  attachment?: {
    url: string;
    filename: string;
  };
}

export interface Service {
  id: string | number;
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

export interface ReportArticle {
  id: string | number;
  documentId?: string;
  title: string;
  description: string;
  short_description?: string;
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
  reports_tags?: Array<{
    id: string | number;
    name: string;
    slug: string;
  }>;
}

export interface PdfAccessData {
  id: string;
  title: string;
  url?: string;
  source:
  | "publication"
  | "business-landscape-issue"
  | "business-landscape-article";
  parentDocumentId?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorPosition: string;
  authorImage?: {
    url: string;
    alt: string;
  };
  isActive: boolean;
  order: number;
}

export interface TestimonialsSectionData {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  backgroundColor?: string;
  isActive: boolean;
}
