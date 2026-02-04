import { payload } from "../lib/payload";

export async function getHeroSlides() {
  try {
    const response = await payload.find({
      collection: "hero-slides",
      sort: "order",
    });

    return response.docs;
  } catch (error) {
    console.error("Error fetching hero slides:", error);
    return [];
  }
}
