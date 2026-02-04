import { CollectionConfig } from "payload";

const Publications: CollectionConfig = {
  slug: "publications",
  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "status",
      "category",
      "publishedAt",
      "author.name",
    ],
    group: "Content",
    description: "Manage all your publications, articles, and research papers",
    listSearchableFields: ["title", "description", "author.name", "tags"],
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
                placeholder: "Enter publication title",
              },
            },
            {
              name: "description",
              type: "textarea",
              required: true,
              admin: {
                description: "A brief summary of the publication",
                placeholder: "Enter a compelling description",
              },
            },
            {
              name: "body",
              type: "richText",
              required: true,
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "thumbnail",
              type: "upload",
              relationTo: "media",
              required: true,
              admin: {
                description: "Featured image for the publication",
              },
            },
            {
              name: "attachments",
              type: "relationship",
              relationTo: "documents",
              hasMany: true,
              admin: {
                description: "PDF attachments for this publication",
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
        description: "Current status of the publication",
      },
    },
    {
      name: "author",
      type: "group",
      admin: {
        position: "sidebar",
        description: "Optional author information",
      },
      fields: [
        {
          name: "name",
          type: "text",
        },
        {
          name: "email",
          type: "email",
        },
        {
          name: "affiliation",
          type: "text",
        },
      ],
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
        description: "When this publication should go live",
      },
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
      admin: {
        position: "sidebar",
        description: "Primary category of the publication",
      },
    },
    {
      name: "badge",
      label: "Badge",
      type: "select",
      admin: {
        position: "sidebar",
        description:
          'Optional pricing badge shown on publications (e.g. "Free" or "For Sale")',
      },
      options: [
        {
          label: "Free",
          value: "free",
        },
        {
          label: "For Sale",
          value: "for sale",
        },
      ],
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
      name: "metadata",
      type: "group",
      admin: {
        position: "sidebar",
      },
      fields: [
        {
          name: "doi",
          label: "DOI",
          type: "text",
          admin: {
            description: "Digital Object Identifier",
          },
        },
        {
          name: "citation",
          type: "textarea",
          admin: {
            description: "Suggested citation format",
          },
        },
      ],
    },
  ],
  timestamps: true,
};

export default Publications;
