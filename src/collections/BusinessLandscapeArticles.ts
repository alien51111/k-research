/* eslint-disable @typescript-eslint/no-explicit-any */
import { CollectionConfig } from "payload";

const BusinessLandscapeArticles: CollectionConfig = {
  slug: "business_landscape_articles",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "articleType", "status", "author", "publishedAt"],
    group: "Content",
    description:
      "Manage articles within Business Landscape magazine issues. Create articles with rich content or upload PDF documents.",
    listSearchableFields: ["title", "excerpt", "author"],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "articleType",
      type: "radio",
      defaultValue: "content",
      required: true,
      options: [
        {
          label: "Content Article",
          value: "content",
        },
        {
          label: "PDF Article",
          value: "pdf",
        },
      ],
      admin: {
        position: "sidebar",
        description: "Choose how to create this article",
        layout: "horizontal",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Basic Information",
          fields: [
            {
              name: "title",
              type: "text",
              required: false,
              admin: {
                placeholder: "Enter article title",
                condition: (data) => data.articleType === "content",
                description: "Article title (only needed for content articles)",
              },
              hooks: {
                beforeValidate: [
                  ({ value, data }) => {
                    // Auto-generate title for PDF articles from PDF filename
                    if (
                      (data as any)?.articleType === "pdf" &&
                      !value &&
                      (data as any)?.mainPdf
                    ) {
                      // If mainPdf is populated (object), use its filename/title
                      if (
                        typeof (data as any).mainPdf === "object" &&
                        (data as any).mainPdf !== null
                      ) {
                        return (
                          (data as any).mainPdf.title ||
                          (data as any).mainPdf.filename ||
                          "PDF Article"
                        );
                      }
                      // If mainPdf is just an ID, we'll need to fetch it
                      // For now, just use a generic title
                      return "PDF Article";
                    }
                    return value;
                  },
                ],
              },
              validate: (value, { data }) => {
                if ((data as any)?.articleType === "content" && !value) {
                  return "Title is required for content articles";
                }
                return true;
              },
            },
            {
              name: "excerpt",
              type: "textarea",
              required: false,
              admin: {
                description:
                  "A brief summary of the article (only needed for content articles)",
                placeholder: "Enter a compelling excerpt",
                condition: (data) => data.articleType === "content",
              },
              validate: (value, { data }) => {
                if ((data as any)?.articleType === "content" && !value) {
                  return "Excerpt is required for content articles";
                }
                return true;
              },
            },
            {
              name: "content",
              type: "richText",
              required: false,
              admin: {
                description: "Full article content (used for Content Articles)",
                condition: (data) => data.articleType === "content",
              },
            },
            {
              name: "mainPdf",
              type: "upload",
              relationTo: "documents",
              required: false,
              admin: {
                description:
                  "Main PDF document (used for PDF Articles). Note: PDF title and description are optional - they will default to filename if not provided.",
                condition: (data) => data.articleType === "pdf",
              },
              validate: (value, { data }) => {
                if ((data as any)?.articleType === "pdf" && !value) {
                  return "PDF document is required for PDF articles";
                }
                return true;
              },
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "featuredImage",
              type: "upload",
              relationTo: "media",
              admin: {
                description: "Featured image for the article (optional)",
              },
            },
            {
              name: "attachments",
              type: "relationship",
              relationTo: "documents",
              hasMany: true,
              admin: {
                description: "PDF attachments for this article (optional)",
              },
            },
          ],
        },
      ],
    },
    {
      name: "status",
      type: "select",
      defaultValue: "draft",
      required: true,
      options: [
        { label: "Draft", value: "draft" },
        { label: "Under Review", value: "review" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ],
      admin: {
        position: "sidebar",
        description: "Current status of the article",
      },
    },
    {
      name: "slug",
      type: "text",
      required: false,
      unique: true,
      admin: {
        position: "sidebar",
        description:
          "URL-friendly version of the title (only needed for content articles)",
        condition: (data) => data.articleType === "content",
      },
      validate: (value, { data }) => {
        if ((data as any)?.articleType === "content" && !value) {
          return "Slug is required for content articles";
        }
        return true;
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            // Generate slug for content articles from title
            if (
              (data as any)?.articleType === "content" &&
              !value &&
              (data as any)?.title
            ) {
              return (data as any).title.toLowerCase().replace(/[^\w-]+/g, "-");
            }
            // Generate slug for PDF articles from filename or generic
            if ((data as any)?.articleType === "pdf" && !value) {
              if (
                (data as any)?.mainPdf &&
                typeof (data as any).mainPdf === "object" &&
                (data as any).mainPdf !== null
              ) {
                const filename =
                  (data as any).mainPdf.filename ||
                  (data as any).mainPdf.title ||
                  "pdf-article";
                return filename.toLowerCase().replace(/[^\w-]+/g, "-");
              }
              return `pdf-article-${Date.now()}`;
            }
            return value;
          },
        ],
      },
    },
    {
      name: "author",
      type: "text",
      required: true,
      admin: {
        position: "sidebar",
        placeholder: "e.g., Dr. Ahmed Al-Rashid",
        description: "Article author name",
      },
    },
    {
      name: "readTime",
      type: "number",
      required: true,
      admin: {
        position: "sidebar",
        placeholder: "read time in minutes",
        description: "Estimated reading time in minutes",
      },
    },
    {
      name: "publishedAt",
      type: "date",
      required: true,
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "dayAndTime",
        },
        description: "When this article should go live",
      },
    },
  ],
  timestamps: true,
};

export default BusinessLandscapeArticles;
