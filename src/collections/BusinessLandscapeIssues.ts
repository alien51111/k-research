import { CollectionConfig } from "payload";

const BusinessLandscapeIssues: CollectionConfig = {
  slug: "business_landscape_issues",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "status", "issueNumber", "publishedAt"],
    group: "Content",
    description: "Manage Business Landscape magazine issues",
    listSearchableFields: ["title", "description", "issueNumber"],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Basic Information",
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
              admin: {
                placeholder: "Enter issue title",
              },
            },
            {
              name: "description",
              type: "textarea",
              required: true,
              admin: {
                description: "A brief summary of the issue",
                placeholder: "Enter a compelling description",
              },
            },
            {
              name: "issueNumber",
              type: "text",
              required: true,
              admin: {
                placeholder: "e.g., Issue 12",
              },
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "coverImage",
              type: "upload",
              relationTo: "media",
              admin: {
                description: "Cover image for the magazine issue",
              },
            },
            {
              name: "attachments",
              type: "relationship",
              relationTo: "documents",
              hasMany: true,
              admin: {
                description:
                  "PDF attachments for this magazine issue (optional)",
              },
            },
          ],
        },
        {
          label: "Body Content",
          fields: [
            {
              name: "bodyContent",
              type: "blocks",
              admin: {
                description:
                  "Flexible content blocks for the issue body (optional)",
              },
              blocks: [
                {
                  slug: "textBlock",
                  labels: {
                    singular: "Text Block",
                    plural: "Text Blocks",
                  },
                  fields: [
                    {
                      name: "content",
                      type: "richText",
                      required: true,
                      admin: {
                        description: "Rich text content",
                      },
                    },
                  ],
                },
                {
                  slug: "imageBlock",
                  labels: {
                    singular: "Image Block",
                    plural: "Image Blocks",
                  },
                  fields: [
                    {
                      name: "image",
                      type: "upload",
                      relationTo: "media",
                      required: true,
                      admin: {
                        description: "Image for this block",
                      },
                    },
                    {
                      name: "caption",
                      type: "text",
                      admin: {
                        description: "Optional image caption",
                      },
                    },
                  ],
                },
                {
                  slug: "textImageBlock",
                  labels: {
                    singular: "Text + Image Block",
                    plural: "Text + Image Blocks",
                  },
                  fields: [
                    {
                      name: "layout",
                      type: "select",
                      required: true,
                      defaultValue: "textLeft",
                      options: [
                        { label: "Text Left, Image Right", value: "textLeft" },
                        { label: "Image Left, Text Right", value: "imageLeft" },
                      ],
                      admin: {
                        description: "Choose the layout arrangement",
                      },
                    },
                    {
                      name: "content",
                      type: "richText",
                      required: true,
                      admin: {
                        description: "Text content",
                      },
                    },
                    {
                      name: "image",
                      type: "upload",
                      relationTo: "media",
                      required: true,
                      admin: {
                        description: "Image for this block",
                      },
                    },
                    {
                      name: "imageCaption",
                      type: "text",
                      admin: {
                        description: "Optional image caption",
                      },
                    },
                  ],
                },
                {
                  slug: "buttonBlock",
                  labels: {
                    singular: "Button Block",
                    plural: "Button Blocks",
                  },
                  fields: [
                    {
                      name: "buttonText",
                      type: "text",
                      required: true,
                      admin: {
                        description: "Text displayed on the button",
                      },
                    },
                    {
                      name: "buttonUrl",
                      type: "text",
                      required: true,
                      admin: {
                        description: "URL the button should link to",
                      },
                    },
                    {
                      name: "buttonStyle",
                      type: "select",
                      required: true,
                      defaultValue: "primary",
                      options: [
                        { label: "Primary (Kapita Brand)", value: "primary" },
                        { label: "Secondary (Outline)", value: "secondary" },
                        { label: "Dark", value: "dark" },
                      ],
                      admin: {
                        description: "Visual style of the button",
                      },
                    },
                    {
                      name: "openInNewTab",
                      type: "checkbox",
                      defaultValue: false,
                      admin: {
                        description: "Open link in new tab",
                      },
                    },
                  ],
                },
              ],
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
        description: "Current status of the issue",
      },
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
        description: "URL-friendly version of the title",
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (!value && data?.title) {
              return data.title.toLowerCase().replace(/[^\w-]+/g, "-");
            }
            return value;
          },
        ],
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
        description: "When this issue should go live",
      },
    },
    {
      name: "tags",
      type: "relationship",
      relationTo: "tags",
      hasMany: true,
      admin: {
        position: "sidebar",
        description: "Related topics and keywords",
      },
    },
    {
      name: "sectors",
      type: "select",
      hasMany: true,
      options: [
        { label: "Retail & E-commerce", value: "retail-ecommerce" },
        { label: "Telecom & Technology", value: "telecom-technology" },
        { label: "Banking & Financial Services", value: "banking-financial" },
        { label: "Healthcare & Pharma", value: "healthcare-pharma" },
        { label: "Energy & Oil/Gas", value: "energy-oil-gas" },
        { label: "FMCG", value: "fmcg" },
        { label: "Real Estate & Construction", value: "real-estate-construction" },
        { label: "Education & Training", value: "education-training" },
        { label: "Tourism", value: "tourism" },
        { label: "Automotive", value: "automotive" },
      ],
      admin: {
        position: "sidebar",
        description: "Business sectors covered in this issue",
      },
    },
    {
      name: "articles",
      type: "relationship",
      relationTo: "business_landscape_articles",
      hasMany: true,
      admin: {
        position: "sidebar",
        description: "Articles included in this magazine issue",
        allowCreate: true,
      },
    },
  ],
  timestamps: true,
};

export default BusinessLandscapeIssues;
