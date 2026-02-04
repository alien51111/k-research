import { CollectionConfig } from "payload";

/**
 * 📞 CONTACT COLLECTION
 *
 * This collection manages contact form submissions from the website:
 *
 * Key Features:
 * 1. 📝 All form fields from contact page
 * 2. 📊 Submission tracking with timestamps
 * 3. 🔒 Access control - only admins can manage submissions
 * 4. ✅ Email validation and required field validation
 * 5. 📋 Service categorization for better organization
 *
 * Form Fields Captured:
 * - name (required) - Full name of the contact
 * - email (required) - Email address for response
 * - phone - Phone number (optional)
 * - company - Company/Organization name (optional)
 * - subject (required) - Subject of the inquiry
 * - message (required) - Detailed message content
 * - service - Type of service they're interested in
 */
const Contact: CollectionConfig = {
  slug: "contact",

  admin: {
    useAsTitle: "subject",
    defaultColumns: ["subject", "name", "email", "service", "submittedAt"],
    group: "Core Services",
    description: "Manage contact form submissions from the website",
  },

  access: {
    // 🔒 Security: Only authenticated admin users can manage contact submissions
    read: ({ req: { user } }) => !!user,
    create: () => true, // Allow public submissions from the website
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },

  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      admin: {
        description: "Full name of the person submitting the contact form",
      },
      validate: (value: string) => {
        if (!value || value.trim().length < 2) {
          return "Name must be at least 2 characters long";
        }
        return true;
      },
    },

    {
      name: "email",
      type: "email",
      required: true,
      admin: {
        description: "Email address for response",
      },
      validate: (value: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return "Please enter a valid email address";
        }
        return true;
      },
    },

    {
      name: "phone",
      type: "text",
      admin: {
        description: "Phone number (optional)",
      },
    },

    {
      name: "company",
      type: "text",
      admin: {
        description: "Company or organization name (optional)",
      },
    },

    {
      name: "subject",
      type: "text",
      required: true,
      admin: {
        description: "Subject of the inquiry",
      },
      validate: (value: string) => {
        if (!value || value.trim().length < 3) {
          return "Subject must be at least 3 characters long";
        }
        return true;
      },
    },

    {
      name: "message",
      type: "textarea",
      required: true,
      admin: {
        description: "Detailed message content",
      },
      validate: (value: string) => {
        if (!value || value.trim().length < 10) {
          return "Message must be at least 10 characters long";
        }
        return true;
      },
    },

    {
      name: "service",
      type: "select",
      required: true,
      defaultValue: "general",
      options: [
        { label: "General Inquiry", value: "general" },
        { label: "Market Research Services", value: "market-research" },
        { label: "Research Products", value: "research-products" },
        { label: "Business Landscape Magazine", value: "magazine" },
        { label: "iData Services", value: "idata" },
        { label: "Partnership/Collaboration", value: "partnership" },
      ],
      admin: {
        description: "Type of service they're interested in",
      },
    },

    {
      name: "submittedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
        readOnly: true,
        description: "When the form was submitted",
      },
      hooks: {
        beforeChange: [
          ({ operation, value }) => {
            // Automatically set submission date on creation
            if (operation === "create" && !value) {
              return new Date();
            }
            return value;
          },
        ],
      },
    },

    {
      name: "ipAddress",
      type: "text",
      admin: {
        readOnly: true,
        description: "IP address of the submitter (for tracking/analytics)",
      },
    },

    {
      name: "userAgent",
      type: "text",
      admin: {
        readOnly: true,
        description: "Browser/device information",
      },
    },

    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "In Progress", value: "in-progress" },
        { label: "Resolved", value: "resolved" },
        { label: "Spam", value: "spam" },
      ],
      admin: {
        description: "Current status of this contact submission",
      },
    },
  ],

  timestamps: true,
};

export default Contact;
