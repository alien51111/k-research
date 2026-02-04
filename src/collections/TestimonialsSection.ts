import { CollectionConfig } from "payload";

const TestimonialsSection: CollectionConfig = {
  slug: "testimonials-section",
  admin: {
    useAsTitle: "title",
    description: "Manage the testimonials section header content",
    defaultColumns: ["title", "subtitle", "updatedAt"],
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
        description: "Whether the testimonials section should be displayed",
        position: "sidebar",
      },
    },
    {
      name: "subtitle",
      type: "text",
      required: true,
      defaultValue: "Client Success",
      admin: {
        description: "The badge/subtitle that appears above the main title",
      },
    },
    {
      name: "title",
      type: "text",
      required: true,
      defaultValue: "What Our Clients Say",
      admin: {
        description: "The main heading for the testimonials section",
      },
    },
    {
      name: "description",
      type: "textarea",
      required: true,
      defaultValue:
        "Hear from the businesses and organizations that have leveraged our research to drive strategic decisions and growth.",
      admin: {
        description: "Description text that appears below the title",
        rows: 3,
      },
    },
    {
      name: "backgroundColor",
      type: "text",
      defaultValue: "#f9fafb",
      admin: {
        description: "Background color for the section (hex code)",
      },
    },
  ],
  timestamps: true,
};

export default TestimonialsSection;
