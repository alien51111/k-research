/* eslint-disable @typescript-eslint/no-explicit-any */
import { getPayload } from "payload";
import config from "../../../../../payload.config";
import { notFound } from "next/navigation";
// Client component for interactivity
import PublicationDetailClient from "./PublicationDetailClient";
import type { Publication } from "@/payload-types";

// ISR: Revalidate every hour
export const revalidate = 3600;

// Generate static params for all published publications at build time
export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config });
    const publications = await payload.find({
      collection: "publications",
      where: {
        status: { equals: "published" },
      },
      limit: 100,
      select: { slug: true },
    });

    return publications.docs.map((pub) => ({
      slug: pub.slug,
    }));
  } catch (error) {
    console.error("Error generating static params for publications:", error);
    return [];
  }
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function PublicationDetailPage({ params }: PageProps) {
  const { slug } = await params;

  try {
    const payload = await getPayload({ config });

    // Fetch the publication by slug
    const result = await payload.find({
      collection: "publications",
      where: {
        slug: { equals: slug },
        status: { equals: "published" },
      },
      depth: 1,
      limit: 1,
    });

    if (!result.docs || result.docs.length === 0) {
      notFound();
    }

    const publication = result.docs[0] as Publication;

    // Fetch related publications (excluding current)
    const relatedResult = await payload.find({
      collection: "publications",
      where: {
        slug: { not_equals: slug },
        status: { equals: "published" },
      },
      limit: 3,
      depth: 1,
      sort: "-publishedAt",
    });

    const relatedPublications = relatedResult.docs;

    return (
      <PublicationDetailClient
        publication={publication}
        relatedPublications={relatedPublications as any[]}
      />
    );
  } catch (error) {
    console.error("Error fetching publication:", error);
    notFound();
  }
}
