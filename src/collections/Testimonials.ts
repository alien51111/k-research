import { CollectionConfig } from "payload";

const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: {
    useAsTitle: "authorName",
    defaultColumns: ["authorName", "authorPosition", "isActive", "createdAt"],
    description: "Manage testimonials and client feedback section",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: "isActive",
      type: "checkbox",
      defaultValue: true,
      admin: {
        description:
          "Whether this testimonial should be displayed on the website",
        position: "sidebar",
      },
    },
    {
      name: "order",
      type: "number",
      required: true,
      defaultValue: 0,
      admin: {
        description:
          "Order in which this testimonial should appear (lower numbers appear first)",
        position: "sidebar",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Testimonial Content",
          fields: [
            {
              name: "quote",
              type: "textarea",
              required: true,
              admin: {
                description: "The testimonial quote/opinion from the client",
                rows: 4,
              },
            },
            {
              name: "authorName",
              type: "text",
              required: true,
              admin: {
                description: "Full name of the person giving the testimonial",
              },
            },
            {
              name: "authorPosition",
              type: "text",
              required: true,
              admin: {
                description: "Job title and company of the testimonial author",
              },
            },
            {
              name: "authorImage",
              type: "upload",
              relationTo: "media",
              admin: {
                description: "Optional profile image of the testimonial author",
              },
            },
          ],
        },
      ],
    },
  ],
  timestamps: true,
};

export default Testimonials;
