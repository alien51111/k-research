import sharp from "sharp";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { buildConfig } from "payload";
import { gcsStorage } from "@payloadcms/storage-gcs";
import type { CollectionConfig } from "payload";

// Import collections
import Publications from "./src/collections/Publications";
import Categories from "./src/collections/Categories";
import Tags from "./src/collections/Tags";
import HeroSlides from "./src/collections/HeroSlides";
import Newsletter from "./src/collections/Newsletter";
import Contact from "./src/collections/Contact";
import ClientLogos from "./src/collections/ClientLogos";
import AboutPage from "./src/collections/AboutPage";
import BusinessLandscapeIssues from "./src/collections/BusinessLandscapeIssues";
import BusinessLandscapeArticles from "./src/collections/BusinessLandscapeArticles";
import PdfAccess from "./src/collections/PdfAccess";
import Testimonials from "./src/collections/Testimonials";
import TestimonialsSection from "./src/collections/TestimonialsSection";

const mediaCollection: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  upload: {
    staticDir: "media",
    // 1. Force all images to WebP (much smaller than JPG/PNG)
    formatOptions: {
      format: "webp",
      options: { quality: 80 }, // 80 is the "sweet spot" for quality vs size
    },
    // 2. Define standard sizes so you don't serve 4K images to mobile users
    imageSizes: [
      {
        name: "thumbnail",
        width: 800,
        height: 450,
        crop: "attention",
        position: "centre",
      },
      {
        name: "card",
        width: 1024,
        height: 576,
        crop: "attention",
        position: "centre",
      },
      {
        name: "tablet",
        width: 1024,
        height: undefined,
        position: "centre",
      },
      {
        name: "hero",
        width: 1920,
        height: 1080,
        crop: "attention",
        position: "centre",
      },
    ],
    // 3. Automatically resize the "original" if it's too huge
    resizeOptions: {
      width: 2000,
      height: undefined,
      withoutEnlargement: true,
    },
    adminThumbnail: "thumbnail",
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
    {
      name: "caption",
      type: "text",
      required: false,
    },
  ],
};

const documentsCollection: CollectionConfig = {
  slug: "documents",
  admin: {
    useAsTitle: "filename",
    defaultColumns: ["filename", "filesize", "createdAt"],
  },
  access: {
    read: () => true, // Anyone can read documents (for public downloads)
    create: ({ req: { user } }) => !!user, // Only authenticated users can upload
    update: ({ req: { user } }) => !!user, // Only authenticated users can update
    delete: ({ req: { user } }) => !!user, // Only authenticated users can delete
  },
  upload: {
    staticDir: "documents",
    mimeTypes: ["application/pdf"],
    adminThumbnail: ({ doc }) =>
      doc?.filename ? `/api/documents/${doc.id}` : null,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: false,
      admin: {
        description: "Optional title for the document (defaults to filename)",
      },
    },
    {
      name: "description",
      type: "textarea",
      required: false,
      admin: {
        description: "Optional description of the document content",
      },
    },
    {
      name: "filesize",
      type: "number",
      admin: {
        readOnly: true,
        hidden: false,
      },
      hooks: {
        beforeValidate: [
          ({ value, req }) => {
            if (req?.file?.size) {
              return req.file.size;
            }
            return value;
          },
        ],
      },
      validate: async (value) => {
        if (value > 62914560) {
          // 60MB in bytes
          return "File size must not exceed 60MB";
        }
        return true;
      },
    },
  ],
};

const dbAdapter = mongooseAdapter({
  url: process.env.DATABASE_URI || "",
  connectOptions: {
    // This ensures Mongoose doesn't try to create indexes on every startup
    autoIndex: process.env.NODE_ENV === "production",
    // This helps prevent the "Cannot overwrite model" error
    autoCreate: false,
  },
});

export default buildConfig({
  // Admin panel configuration
  admin: {
    meta: {
      titleSuffix: "- Kapita Research",
      icons: [
        {
          url: "/favicon.ico",
          rel: "icon",
          type: "image/x-icon",
        },
      ],
    },
  },

  // If you'd like to use Rich Text, pass your editor here
  editor: lexicalEditor(),

  // Define and configure your collections in this array
  collections: [
    Publications,
    Categories,
    Tags,
    documentsCollection,
    mediaCollection,
    HeroSlides,
    Newsletter,
    Contact,
    ClientLogos,
    AboutPage,
    BusinessLandscapeIssues,
    BusinessLandscapeArticles,
    PdfAccess,
    Testimonials,
    TestimonialsSection,
  ],

  // Configure global upload settings
  upload: {
    limits: {
      fileSize: 62914560, // 60MB in bytes
    },
  },

  plugins: [
    // Temporarily disable GCS until environment variables are set up
    ...(process.env.GCS_BUCKET
      ? [
        gcsStorage({
          collections: {
            media: true,
            documents: true,
          },
          bucket: process.env.GCS_BUCKET!,
          options: {
            credentials: {
              type: "service_account",
              project_id: process.env.GCS_PROJECT_ID!,
              private_key_id: process.env.GCS_PRIVATE_KEY_ID!,
              private_key: process.env.GCS_PRIVATE_KEY!,
              client_email: process.env.GCS_CLIENT_EMAIL!,
              client_id: process.env.GCS_CLIENT_ID!,
              universe_domain: process.env.GCS_UNIVERSE_DOMAIN!,
            },
          },
        }),
      ]
      : []),
  ],

  // Your Payload secret - should be a complex and secure string, unguessable
  secret: process.env.PAYLOAD_SECRET || "",
  // Whichever Database Adapter you're using should go here
  // Mongoose is shown as an example, but you can also use Postgres
  db: dbAdapter,
  // If you want to resize images, crop, set focal point, etc.
  // make sure to install it and pass it to the config.
  // This is optional - if you don't need to do these things,
  // you don't need it!
  sharp,
  typescript: {
    outputFile: "src/payload-types.ts",
  },
  graphQL: {
    disable: true,
  },
  debug: process.env.NODE_ENV === "development",
});
