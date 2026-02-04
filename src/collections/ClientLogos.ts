import { CollectionConfig } from "payload";

const ClientLogos: CollectionConfig = {
  slug: "client-logos",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "isActive", "order", "createdAt"],
    description:
      "Manage client logos displayed in the 'Trusted by Leading Organizations' section",
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      admin: {
        description: "Client/company name for reference and alt text",
      },
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: {
        description:
          "Upload the client's logo image (PNG, JPG, or SVG recommended)",
      },
    },
    {
      name: "website",
      type: "text",
      admin: {
        description: "Optional: Client's website URL (makes logo clickable)",
        placeholder: "https://example.com",
      },
      validate: (val: string) => {
        if (val && val.length > 0) {
          // Basic URL validation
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
  timestamps: true,
};

export default ClientLogos;
