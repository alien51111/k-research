import { CollectionConfig } from "payload";

const HeroSlides: CollectionConfig = {
  slug: "hero-slides",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "contentPosition", "imagePosition", "createdAt"],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: "backgroundColor",
      type: "text",
      required: true,
      defaultValue: "#ffffff",
      admin: {
        description: "Main background color for the entire slide (hex code)",
      },
    },
    {
      name: "title",
      type: "text",
      required: true,
      admin: {
        description: "The main title text that appears on the slide",
      },
    },
    {
      name: "titleColor",
      type: "text",
      required: true,
      defaultValue: "#000000",
      admin: {
        description: "Color for the title text (hex code)",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: {
        description: "The main image for this slide",
      },
    },
    {
      name: "imagePosition",
      type: "select",
      required: true,
      defaultValue: "left",
      options: [
        {
          label: "Left",
          value: "left",
        },
        {
          label: "Right",
          value: "right",
        },
      ],
      admin: {
        description: "Position of the image relative to the content",
      },
    },
    {
      name: "contentPosition",
      type: "select",
      required: true,
      defaultValue: "center",
      options: [
        { label: "Top Left", value: "top-left" },
        { label: "Top Right", value: "top-right" },
        { label: "Center", value: "center" },
        { label: "Middle Left", value: "middle-left" },
        { label: "Middle Right", value: "middle-right" },
        { label: "Bottom Left", value: "bottom-left" },
        { label: "Bottom Center", value: "bottom-center" },
        { label: "Bottom Right", value: "bottom-right" },
      ],
      admin: {
        description: "Position of the content within the dots grid",
      },
    },
    {
      name: "dotsBackgroundColor",
      type: "text",
      required: true,
      defaultValue: "#ffffff",
      admin: {
        description: "Background color for the dots section (hex code)",
      },
    },
    {
      name: "dotsColor",
      type: "text",
      required: true,
      defaultValue: "#000000",
      admin: {
        description: "Color of the dots (hex code)",
      },
    },
    {
      name: "buttonGroup",
      type: "group",
      required: true,
      fields: [
        {
          name: "buttonText",
          type: "text",
          required: true,
          admin: {
            description: "Text to display on the button",
          },
        },
        {
          name: "buttonUrl",
          type: "text",
          required: true,
          admin: {
            description: "URL where the button should link to",
          },
        },
        {
          name: "buttonTextColor",
          type: "text",
          required: true,
          defaultValue: "#ffffff",
          admin: {
            description: "Color for the button text (hex code)",
          },
        },
        {
          name: "buttonBackgroundColor",
          type: "text",
          required: true,
          defaultValue: "#000000",
          admin: {
            description: "Background color for the button (hex code)",
          },
        },
      ],
    },
    {
      name: "order",
      type: "number",
      required: true,
      defaultValue: 0,
      admin: {
        description:
          "Order in which this slide should appear (lower numbers appear first)",
      },
    },
  ],
  timestamps: true,
};

export default HeroSlides;
