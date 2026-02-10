import type { Media } from "@/payload-types";

/**
 * Type guard to check if a field is a populated Media object
 * @param media - The field to check (string ID, Media object, or null/undefined)
 * @returns True if the media is a populated Media object
 */
export const isMediaObject = (
    media: string | Media | null | undefined
): media is Media => {
    return (
        media !== null &&
        media !== undefined &&
        typeof media !== "string" &&
        typeof media === "object" &&
        "url" in media
    );
};
