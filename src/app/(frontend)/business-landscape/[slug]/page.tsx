
import { getPayload } from "payload";
import config from "../../../../../payload.config";
import { notFound } from "next/navigation";
import BusinessLandscapeDetailClient from "./BusinessLandscapeDetailClient";
import type { BusinessLandscapeIssue, BusinessLandscapeArticle } from "@/payload-types";

// ISR: Revalidate every hour
export const revalidate = 3600;

// Generate static params for all published issues at build time
export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config });
    const issues = await payload.find({
      collection: "business_landscape_issues",
      where: {
        status: { equals: "published" },
      },
      limit: 100,
      select: { slug: true },
    });

    if (!issues.docs) {
      return [];
    }

    return issues.docs.map((issue) => {
      // Ensure slug exists before returning
      if (!issue.slug) return null;
      return {
        slug: issue.slug,
      };
    }).filter(Boolean); // Filter out nulls
  } catch (error) {
    console.error("Error generating static params for business landscape:", error);
    return [];
  }
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BusinessLandscapeDetailPage({ params }: PageProps) {
  const { slug } = await params;

  try {
    const payload = await getPayload({ config });

    // 1. Fetch issue and related issues in parallel
    // We fetch related issues now to maximize parallelism
    const issuePromise = payload.find({
      collection: "business_landscape_issues",
      where: {
        slug: { equals: slug },
        status: { equals: "published" },
      },
      depth: 1,
      limit: 1,
    });

    const relatedIssuesPromise = payload.find({
      collection: "business_landscape_issues",
      where: {
        slug: { not_equals: slug },
        status: { equals: "published" },
      },
      limit: 3,
      depth: 1,
      sort: "-publishedAt",
    });

    // Wait for the issue first, as we need its ID for the articles query
    const issueResult = await issuePromise;

    if (!issueResult.docs || issueResult.docs.length === 0) {
      notFound();
    }

    const issue = issueResult.docs[0] as BusinessLandscapeIssue;

    // 2. Extract articles directly from the issue relationship
    // Since the relationship is defined on the Issue (hasMany articles), we don't need a separate query.
    // The issue fetch with depth: 2 already populated the articles.
    const relatedIssuesResult = await relatedIssuesPromise;

    // Ensure articles is treated as an array of BusinessLandscapeArticle
    const articles = (issue.articles || []) as BusinessLandscapeArticle[];
    const relatedIssues = relatedIssuesResult.docs as BusinessLandscapeIssue[];

    return (
      <BusinessLandscapeDetailClient
        issue={issue}
        articles={articles}
        relatedIssues={relatedIssues}
      />
    );
  } catch (error) {
    console.error("Error fetching business landscape issue:", error);
    notFound();
  }
}
