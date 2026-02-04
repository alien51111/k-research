import { CollectionConfig } from "payload";

/**
 * 📄 PDF ACCESS COLLECTION
 *
 * This collection manages PDF access requests with email collection and bot protection.
 *
 * Key Features:
 * 1. 📧 Email collection for PDF access
 * 2. 🤖 Bot protection using honeypot field
 * 3. 📊 PDF tracking and analytics
 * 4. 🔒 Access control and audit trail
 * 5. ✅ Email validation and required field validation
 * 6. 📋 PDF categorization and source tracking
 *
 * How this works:
 * - Users request access to PDFs by providing email
 * - Bot protection prevents spam submissions
 * - Track which PDFs are accessed most frequently
 * - Audit trail for all PDF access requests
 */
const PdfAccess: CollectionConfig = {
  slug: "pdf-access",

  admin: {
    useAsTitle: "email",
    defaultColumns: [
      "email",
      "pdfTitle",
      "sourceDocument",
      "pdfSource",
      "requestedAt",
      "isValidSubmission",
    ],
    group: "Analytics",
    description: "Track PDF access requests and email collection",
    listSearchableFields: ["email", "pdfTitle"],
  },

  access: {
    // 🔒 Security: Only authenticated admin users can manage PDF access records
    read: ({ req: { user } }) => !!user,
    create: () => true, // Allow public submissions from the website
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => !!user,
  },

  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      admin: {
        description: "Email address of user requesting PDF access",
      },
      validate: (value: string) => {
        // Enhanced email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return "Please enter a valid email address";
        }

        // Check for common disposable email domains
        const disposableEmailDomains = [
          "tempmail.org",
          "10minutemail.com",
          "guerrillamail.com",
          "mailinator.com",
          "throwaway.email",
        ];
        const emailDomain = value.split("@")[1]?.toLowerCase();
        if (emailDomain && disposableEmailDomains.includes(emailDomain)) {
          return "Please use a permanent email address";
        }

        return true;
      },
    },

    {
      name: "pdfTitle",
      type: "text",
      required: true,
      admin: {
        description: "Title of the PDF being accessed",
      },
    },

    {
      name: "sourceDocument",
      type: "relationship",
      relationTo: [
        "publications",
        "business_landscape_issues",
        "business_landscape_articles",
      ],
      required: false,
      admin: {
        description:
          "Reference to the actual document from Publications, Business Landscape Issues, or Business Landscape Articles",
      },
    },

    {
      name: "pdfId",
      type: "text",
      required: true,
      admin: {
        description: "Unique identifier of the PDF/document",
      },
    },

    {
      name: "pdfSource",
      type: "select",
      required: true,
      options: [
        { label: "Publication", value: "publication" },
        {
          label: "Business Landscape Issue",
          value: "business-landscape-issue",
        },
        {
          label: "Business Landscape Article",
          value: "business-landscape-article",
        },
      ],
      admin: {
        description: "Source page where PDF access was requested",
      },
    },

    {
      name: "pdfUrl",
      type: "text",
      admin: {
        description: "URL of the PDF file",
      },
    },

    {
      name: "botField",
      type: "text",
      admin: {
        description:
          "Honeypot field for bot detection - should always be empty for legitimate submissions",
        readOnly: false,
      },
      validate: (value: string) => {
        // 🤖 Bot Protection: If this field has content, it's likely a bot
        if (value && value.trim() !== "") {
          return "Invalid submission detected";
        }
        return true;
      },
    },

    {
      name: "isValidSubmission",
      type: "checkbox",
      defaultValue: true,
      admin: {
        description: "Indicates if this was a legitimate submission (not spam)",
        readOnly: true,
      },
    },

    {
      name: "requestedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
        readOnly: true,
        description: "When the PDF access was requested",
      },
      hooks: {
        beforeChange: [
          ({ operation, value }) => {
            // Automatically set request date on creation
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
        description: "IP address of the requester (for analytics)",
      },
    },

    {
      name: "userAgent",
      type: "text",
      admin: {
        readOnly: true,
        description: "Browser user agent (for analytics)",
      },
    },

    {
      name: "referrerPage",
      type: "text",
      admin: {
        description: "Page URL where the request originated",
      },
    },

    {
      name: "accessGranted",
      type: "checkbox",
      defaultValue: true,
      admin: {
        description: "Whether access to the PDF was granted",
      },
    },
  ],

  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        // 🤖 Enhanced bot detection
        if (operation === "create") {
          // Check if botField was filled (indicates bot)
          if (data.botField && data.botField.trim() !== "") {
            data.isValidSubmission = false;
            data.accessGranted = false;
          }

          // Capture IP address for tracking
          const reqWithIp = req as { ip?: string };
          if (reqWithIp.ip) {
            data.ipAddress = reqWithIp.ip;
          }

          // Capture user agent for analytics
          if (req.headers && req.headers["user-agent"]) {
            data.userAgent = req.headers["user-agent"] as string;
          }
        }

        return data;
      },
    ],
  },

  timestamps: true,
};

export default PdfAccess;
