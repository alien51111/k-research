// Helper to determine API base URL
// On client: use relative URL to avoid CORS and mixed content issues
// On server: use absolute URL from env var
const getApiBaseUrl = () => {
  if (typeof window !== "undefined") {
    return "";
  }
  return process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq";
};

export async function getTestimonials() {
  try {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(
      `${baseUrl}/api/testimonials?where[isActive][equals]=true&sort=order&limit=10&depth=1`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch testimonials: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data.docs;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
}

export async function getTestimonialsSection() {
  try {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(
      `${baseUrl}/api/testimonials-section?where[isActive][equals]=true&limit=1`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch testimonials section: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data.docs[0] || null;
  } catch (error) {
    console.error("Error fetching testimonials section:", error);
    return null;
  }
}
