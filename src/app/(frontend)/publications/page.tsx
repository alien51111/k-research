import { getPayload } from "payload";
import config from "../../../../payload.config";
import PublicationsClient from "./PublicationsClient";
import type { ResearchArticle } from "@/types";

// ISR: Revalidate every hour (3600 seconds)
// This caches the page and rebuilds it in the background when stale
export const revalidate = 3600;

export default async function Publications() {
  const ITEMS_PER_PAGE = 9;

  // Fetch publications using Payload Local API (no HTTP round-trip)
  let initialData = {
    docs: [] as ResearchArticle[],
    totalDocs: 0,
    totalPages: 0,
    page: 1,
    hasNextPage: false,
    hasPrevPage: false,
  };

  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "publications",
      where: {
        status: {
          equals: "published",
        },
      },
      sort: "-publishedAt",
      limit: ITEMS_PER_PAGE,
      page: 1,
      depth: 2,
    });

    initialData = {
      docs: result.docs as unknown as ResearchArticle[],
      totalDocs: result.totalDocs,
      totalPages: result.totalPages,
      page: result.page || 1,
      hasNextPage: result.hasNextPage,
      hasPrevPage: result.hasPrevPage,
    };
  } catch (error) {
    console.error("Error fetching publications:", error);
  }

  return (
    <>
      {/* Page Header - Static part stays in Server Component */}
      <section className="bg-kapita-3 text-white py-16 mt-16 md:mt-20">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Publications</h1>
          <p className="text-lg max-w-3xl mx-auto">
            Explore our collection of research papers, market analyses, and
            industry insights that help businesses make informed decisions.
          </p>
        </div>
      </section>

      {/* Client Component for interactive parts */}
      <PublicationsClient initialData={initialData} />
    </>
  );
}

