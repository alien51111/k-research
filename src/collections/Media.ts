import type { CollectionConfig } from "payload";

const Media: CollectionConfig = {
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
            width: 1920,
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

export default Media;