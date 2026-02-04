import { getPublicationsPaginated } from "@/services/publications";
import PublicationsClient from "./PublicationsClient";

export const revalidate = 3600; // Cache for 1 hour

export default async function Publications() {
  const ITEMS_PER_PAGE = 9;

  // Initial data fetch on the server
  const initialData = await getPublicationsPaginated(1, ITEMS_PER_PAGE);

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
