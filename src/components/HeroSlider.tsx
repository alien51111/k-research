import { getPayload } from "payload";
import config from "../../payload.config";
import HeroSliderClient, { type HeroSlideData } from "./HeroSliderClient";
import LoadingIcon from "./LoadingIcon";

/**
 * HeroSlider Server Component
 *
 * Fetches hero slides on the server using Payload Local API (no HTTP round-trip)
 * and passes them to the client component for interactive rendering.
 */
export default async function HeroSlider() {
  let slides: HeroSlideData[] = [];

  try {
    const payload = await getPayload({ config });
    const response = await payload.find({
      collection: "hero-slides",
      sort: "order",
      depth: 1,
    });

    slides = (response.docs || []).map((doc) => ({
      id: doc.id,
      title: doc.title,
      titleColor: doc.titleColor || "#000000",
      backgroundColor: doc.backgroundColor || "#ffffff",
      image: {
        url:
          typeof doc.image === "object" && doc.image !== null
            ? (doc.image as { url?: string }).url || ""
            : "",
      },
      imagePosition: (doc.imagePosition as "left" | "right") || "left",
      contentPosition: doc.contentPosition || "center",
      dotsBackgroundColor: doc.dotsBackgroundColor || "#ffffff",
      dotsColor: doc.dotsColor || "#000000",
      buttonGroup: {
        buttonText: doc.buttonGroup?.buttonText || "Learn More",
        buttonUrl: doc.buttonGroup?.buttonUrl || "/",
        buttonTextColor: doc.buttonGroup?.buttonTextColor || "#ffffff",
        buttonBackgroundColor:
          doc.buttonGroup?.buttonBackgroundColor || "#000000",
      },
    }));
  } catch (error) {
    console.error("Error fetching hero slides:", error);
  }

  if (slides.length === 0) {
    return (
      <div className="relative h-screen mt-16 md:mt-20 z-10">
        <div className="relative min-h-[400px] h-[calc(100vh-80px)] max-h-[800px] bg-neutral-background-secondary flex items-center justify-center">
          <LoadingIcon />
        </div>
      </div>
    );
  }

  return <HeroSliderClient slides={slides} />;
}
