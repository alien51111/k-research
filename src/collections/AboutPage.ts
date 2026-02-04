import { CollectionConfig } from "payload";

/**
 * 📄 ABOUT PAGE SINGLETON COLLECTION
 *
 * This collection manages all content for the About page.
 * It's designed as a singleton (only one instance should exist).
 */
const AboutPage: CollectionConfig = {
  slug: "about-page",

  admin: {
    useAsTitle: "heroTitle",
    defaultColumns: ["heroTitle", "updatedAt"],
    group: "Pages",
    description: "Manage the About page content - singleton collection",
    hideAPIURL: true,
    pagination: {
      defaultLimit: 1,
    },
  },

  labels: {
    singular: "About Page",
    plural: "About Page",
  },

  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: () => false,
  },

  fields: [
    // Hero Section
    {
      type: "collapsible",
      label: "Hero Section",
      admin: {
        initCollapsed: false,
      },
      fields: [
        {
          name: "heroTitle",
          type: "text",
          required: true,
        },
        {
          name: "heroSubtitle",
          type: "textarea",
          required: true,
        },
      ],
    },

    // Overview Section
    {
      type: "collapsible",
      label: "Overview Section",
      admin: {
        initCollapsed: false,
      },
      fields: [
        {
          name: "overviewTitle",
          type: "text",
          required: true,
        },
        {
          name: "overviewContent",
          type: "richText",
          required: true,
        },
      ],
    },

    // Client Logos Section
    {
      type: "collapsible",
      label: "Client Logos Section",
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: "clientLogosTitle",
          type: "text",
          required: true,
        },
        {
          name: "clientLogos",
          type: "array",
          required: false,
          fields: [
            {
              name: "logo",
              type: "upload",
              relationTo: "media",
              required: true,
              admin: {
                description: "Upload client logo (recommended size: 200x100px)",
              },
            },
            {
              name: "name",
              type: "text",
              required: false,
              admin: {
                description: "Optional client name",
              },
            },
            {
              name: "website",
              type: "text",
              required: false,
              admin: {
                description:
                  "Optional client website URL (makes logo clickable)",
                placeholder: "https://example.com",
              },
              validate: (val: string) => {
                if (val && val.length > 0) {
                  try {
                    new URL(val);
                    return true;
                  } catch {
                    return "Please enter a valid URL (e.g., https://example.com)";
                  }
                }
                return true;
              },
            },
            {
              name: "order",
              type: "number",
              required: true,
              defaultValue: 0,
              admin: {
                description: "Display order (lower numbers appear first)",
              },
            },
            {
              name: "isActive",
              type: "checkbox",
              required: true,
              defaultValue: true,
              admin: {
                description: "Show/hide this logo on the website",
              },
            },
          ],
        },
      ],
    },

    // Vision, Mission & Values Section
    {
      type: "collapsible",
      label: "Vision, Mission & Values Section",
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: "visionMissionValuesTitle",
          type: "text",
          required: true,
        },
        {
          name: "visionMissionValuesItems",
          type: "array",
          required: true,
          fields: [
            {
              name: "itemTitle",
              type: "text",
              required: true,
            },
            {
              name: "itemContent",
              type: "textarea",
              required: true,
            },
            {
              name: "iconType",
              type: "select",
              options: [
                { label: "Vision", value: "vision" },
                { label: "Mission", value: "mission" },
                { label: "Values", value: "values" },
              ],
              required: true,
            },
            {
              name: "image",
              type: "upload",
              relationTo: "media",
              required: false,
              admin: {
                description:
                  "Optional: Upload an image to override the color icon.",
              },
            },
            {
              name: "colorScheme",
              type: "select",
              options: [
                { label: "Primary (Kapita 1)", value: "kapita-1" },
                { label: "Secondary (Kapita 2)", value: "kapita-2" },
                { label: "Tertiary (Kapita 3)", value: "kapita-3" },
              ],
              required: true,
              admin: {
                condition: (data, siblingData) => !siblingData.image,
                description:
                  "Select a Kapita color (only used if no image is uploaded)",
              },
            },
          ],
        },
      ],
    },

    // Team Section
    {
      type: "collapsible",
      label: "Team & Leadership",
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: "teamTitle",
          type: "text",
          required: true,
        },
        {
          name: "teamMembers",
          type: "array",
          required: true,
          fields: [
            {
              name: "memberName",
              type: "text",
              required: true,
            },
            {
              name: "memberPosition",
              type: "text",
              required: true,
            },
            {
              name: "memberImage",
              type: "upload",
              relationTo: "media",
            },
            {
              name: "memberOrder",
              type: "number",
              defaultValue: 0,
            },
            {
              name: "isActive",
              type: "checkbox",
              defaultValue: true,
            },
          ],
        },
      ],
    },
  ],

  timestamps: true,
};

export default AboutPage;
