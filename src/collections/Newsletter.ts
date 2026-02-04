import { CollectionConfig } from "payload";

/**
 * 📧 NEWSLETTER COLLECTION
 *
 * This collection manages newsletter subscriptions with bot protection:
 *
 * Key Features:
 * 1. 📧 Email field - stores subscriber email addresses
 * 2. 🤖 Bot protection - honeypot field to detect spam submissions
 * 3. 📊 Subscription tracking - tracks when users subscribed
 * 4. 🔒 Access control - only admins can manage subscriptions
 * 5. ✅ Email validation - ensures valid email format
 *
 * How the bot protection works:
 * - The 'botField' is a honeypot field that should remain empty
 * - Real users won't see or fill this field (it's hidden via CSS)
 * - Bots typically fill all available fields, exposing themselves
 * - If botField has content, we reject the submission
 */
const Newsletter: CollectionConfig = {
  slug: "newsletter",

  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "subscribedAt", "isValidSubmission"],
    group: "Core Services",
    description: "Manage newsletter subscriptions with spam protection",
  },

  access: {
    // 🔒 Security: Only authenticated admin users can manage newsletter subscriptions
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
      unique: true, // Prevent duplicate subscriptions
      admin: {
        description: "Subscriber email address",
      },
      validate: (value) => {
        // Additional email validation
        if (!value) {
          return "Email is required";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return "Please enter a valid email address";
        }
        return true;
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
      validate: (value) => {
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
      name: "subscribedAt",
      type: "date",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
        readOnly: true,
        description: "When the user subscribed",
      },
      hooks: {
        beforeChange: [
          ({ operation, value }) => {
            // Automatically set subscription date on creation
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
        description: "IP address of the subscriber (for tracking/analytics)",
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
  ],

  hooks: {
    beforeChange: [
      ({ data, req, operation }) => {
        // 🤖 Enhanced bot detection
        if (operation === "create") {
          // Check if botField was filled (indicates bot)
          if (data.botField && data.botField.trim() !== "") {
            data.isValidSubmission = false;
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
};

export default Newsletter;
