import { MetadataRoute } from "next";
import { getPayloadClient } from "@/lib/getPayload";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://research.kapita.iq";

const IS_DEV = process.env.NODE_ENV !== "production";

// Regenerate sitemap every week
export const revalidate = 604800;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Handle build-time where PAYLOAD_SECRET might not be available
  let payload: Awaited<ReturnType<typeof getPayloadClient>> | null = null;
  try {
    payload = await getPayloadClient();
  } catch (error) {
    if (IS_DEV) {
      console.warn(
        "Payload not available during build, generating static sitemap only:",
        error
      );
    }
  }

  // Static routes (omit lastModified since they don't change frequently)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/products`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/publications`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/business-landscape`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Service routes (hardcoded IDs from services page)
  const serviceIds = [
    "market-research",
    "research-products",
    "research-magazine",
    "idata",
  ];
  const serviceRoutes: MetadataRoute.Sitemap = serviceIds.map((id) => ({
    url: `${BASE_URL}/services/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Product routes (hardcoded IDs from products page)
  // TODO: Consider pagination if product count exceeds 1000
  const productIds = [1, 2, 3, 4, 5, 6];
  const productRoutes: MetadataRoute.Sitemap = productIds.map((id) => ({
    url: `${BASE_URL}/products/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic routes from CMS - fetch all collections in parallel
  // TODO: Consider pagination if any collection exceeds 1000 items
  let publications: PromiseSettledResult<{
    docs: Array<{ slug: string; updatedAt: string; id: string }>;
  }> = { status: "rejected", reason: "Payload not available" };
  let businessLandscapeIssues: PromiseSettledResult<{
    docs: Array<{
      slug: string;
      updatedAt: string;
      id: string;
      articles?: Array<string | { id: string }> | null;
    }>;
  }> = { status: "rejected", reason: "Payload not available" };
  let businessLandscapeArticles: PromiseSettledResult<{
    docs: Array<{ slug?: string | null; updatedAt: string; id: string }>;
  }> = { status: "rejected", reason: "Payload not available" };

  if (payload) {
    const results = await Promise.allSettled([
      payload.find({
        collection: "publications",
        where: { status: { equals: "published" } },
        limit: 1000,
        select: { slug: true, updatedAt: true },
      }),
      payload.find({
        collection: "business_landscape_issues",
        where: { status: { equals: "published" } },
        limit: 1000,
        select: { slug: true, updatedAt: true, articles: true },
      }),
      payload.find({
        collection: "business_landscape_articles",
        where: {
          status: { equals: "published" },
          articleType: { equals: "content" },
        },
        limit: 1000,
        select: { slug: true, updatedAt: true },
      }),
    ]);

    publications = results[0];
    businessLandscapeIssues = results[1];
    businessLandscapeArticles = results[2];
  }

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  // Publications
  if (publications.status === "fulfilled" && publications.value.docs) {
    const publicationRoutes: MetadataRoute.Sitemap =
      publications.value.docs.map((pub) => ({
        url: `${BASE_URL}/publications/${pub.slug}`,
        lastModified: new Date(pub.updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    dynamicRoutes.push(...publicationRoutes);
  }

  // Business Landscape Issues
  if (
    businessLandscapeIssues.status === "fulfilled" &&
    businessLandscapeIssues.value.docs
  ) {
    const issueRoutes: MetadataRoute.Sitemap =
      businessLandscapeIssues.value.docs.map((issue) => ({
        url: `${BASE_URL}/business-landscape/${issue.slug}`,
        lastModified: new Date(issue.updatedAt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    dynamicRoutes.push(...issueRoutes);

    // Build issue map for articles (avoid N+1 queries)
    const issueMap = new Map();
    for (const issue of businessLandscapeIssues.value.docs) {
      if (issue.articles && Array.isArray(issue.articles)) {
        for (const articleId of issue.articles) {
          issueMap.set(
            typeof articleId === "string" ? articleId : articleId.id,
            issue.slug
          );
        }
      }
    }

    // Business Landscape Articles (using the issue map)
    if (
      businessLandscapeArticles.status === "fulfilled" &&
      businessLandscapeArticles.value.docs
    ) {
      const articleRoutes: MetadataRoute.Sitemap =
        businessLandscapeArticles.value.docs
          .filter((article) => issueMap.has(article.id) && article.slug)
          .map((article) => ({
            url: `${BASE_URL}/business-landscape/${issueMap.get(
              article.id
            )}/articles/${article.slug}`,
            lastModified: new Date(article.updatedAt),
            changeFrequency: "monthly" as const,
            priority: 0.6,
          }));
      dynamicRoutes.push(...articleRoutes);
    }
  }

  // Combine all routes
  const allRoutes = [
    ...staticRoutes,
    ...serviceRoutes,
    ...productRoutes,
    ...dynamicRoutes,
  ];

  // Deduplicate by URL (in case of overlaps) and sort
  const uniqueRoutes = Array.from(
    new Map(allRoutes.map((route) => [route.url, route])).values()
  ).sort((a, b) => a.url.localeCompare(b.url));

  return uniqueRoutes;
}
