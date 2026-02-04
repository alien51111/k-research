import type {
  BusinessLandscapeIssue,
  BusinessLandscapeArticle,
} from "@/payload-types";

export interface BusinessLandscapeIssuesPaginatedResponse {
  docs: BusinessLandscapeIssue[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface BusinessLandscapeIssuesQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  tags?: string[];
  sectors?: string[];
}

export async function getBusinessLandscapeIssues(): Promise<
  BusinessLandscapeIssue[]
> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq/";
    const response = await fetch(
      `${baseUrl}/api/business_landscape_issues?depth=2&where[status][equals]=published`
    );
    if (!response.ok) {
      throw new Error(
        `Failed to fetch business landscape issues: ${response.status} ${response.statusText}`
      );
    }
    const data = await response.json();
    
    // Sort by issue number in descending order (highest first)
    const sortedDocs = data.docs.sort((a: BusinessLandscapeIssue, b: BusinessLandscapeIssue) => {
      const aNumber = parseInt(a.issueNumber) || 0;
      const bNumber = parseInt(b.issueNumber) || 0;
      return bNumber - aNumber; // Descending order (highest first)
    });
    
    return sortedDocs;
  } catch (error) {
    console.error("Error fetching business landscape issues:", error);
    return [];
  }
}

export async function getBusinessLandscapeIssuesPaginated(
  params: BusinessLandscapeIssuesQueryParams = {}
): Promise<BusinessLandscapeIssuesPaginatedResponse> {
  try {
    const { page = 1, limit = 8, search, tags, sectors } = params;
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq/";

    // Build query parameters - remove sort from API call, we'll sort client-side
    const queryParams = new URLSearchParams({
      depth: "3", // Increase depth to ensure sectors field is included
      page: "1", // Get all results first
      limit: "1000", // Large limit to get all issues
      "where[status][equals]": "published",
    });

    // Note: Search, sectors and tags filtering now handled client-side after fetching all data

    const response = await fetch(
      `${baseUrl}/api/business_landscape_issues?${queryParams.toString()}`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch business landscape issues: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    let filteredDocs = data.docs;

    // Debug: Log what we received
    console.log('📊 API Response:', {
      totalDocs: filteredDocs.length,
      firstDocHasSectors: filteredDocs[0]?.sectors ? 'YES' : 'NO',
      firstDocSectors: filteredDocs[0]?.sectors,
      requestedSectors: sectors
    });

    // Apply sectors filtering
    if (sectors && sectors.length > 0) {
      console.log('🎯 Filtering by sectors:', sectors);
      
      // Map sector display names to their API values
      const sectorMapping: { [key: string]: string } = {
        "Retail & E-commerce": "retail-ecommerce",
        "Telecom & Technology": "telecom-technology", 
        "Banking & Financial Services": "banking-financial",
        "Healthcare & Pharma": "healthcare-pharma",
        "Energy & Oil/Gas": "energy-oil-gas",
        "FMCG": "fmcg",
        "Real Estate & Construction": "real-estate-construction",
        "Education & Training": "education-training",
        "Tourism": "tourism",
        "Automotive": "automotive"
      };
      
      const sectorValues = sectors
        .map(sector => sectorMapping[sector])
        .filter(Boolean); // Remove any undefined values
      
      console.log('🔄 Mapped to API values:', sectorValues);
      
      const beforeCount = filteredDocs.length;
      filteredDocs = filteredDocs.filter((issue: BusinessLandscapeIssue) => {
        // Check if issue has sectors field and if any selected sector matches
        const issueSectors = issue.sectors || [];
        const matches = sectorValues.some(sectorValue => 
          issueSectors.includes(sectorValue as typeof issueSectors[0])
        );
        
        console.log(`📝 Issue "${issue.title}":`, {
          sectors: issueSectors,
          matches: matches
        });
        
        return matches;
      });
      
      console.log(`✅ Filtering result: ${beforeCount} → ${filteredDocs.length} issues`);
    }

    // Apply tag filtering
    if (tags && tags.length > 0) {
      filteredDocs = filteredDocs.filter((issue: BusinessLandscapeIssue) =>
        issue.tags?.some((tag: string | { name: string }) => 
          tags.includes(typeof tag === 'string' ? tag : tag.name)
        )
      );
    }

    // Apply search filtering
    if (search) {
      filteredDocs = filteredDocs.filter((issue: BusinessLandscapeIssue) =>
        issue.title.toLowerCase().includes(search.toLowerCase()) ||
        issue.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort by issue number in descending order (highest first)
    const sortedDocs = filteredDocs.sort((a: BusinessLandscapeIssue, b: BusinessLandscapeIssue) => {
      const aNumber = parseInt(a.issueNumber) || 0;
      const bNumber = parseInt(b.issueNumber) || 0;
      return bNumber - aNumber; // Descending order (highest first)
    });

    // Apply pagination
    const totalDocs = sortedDocs.length;
    const totalPages = Math.ceil(totalDocs / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedDocs = sortedDocs.slice(startIndex, endIndex);

    return {
      docs: paginatedDocs,
      totalDocs,
      limit,
      totalPages,
      page,
      pagingCounter: startIndex + 1,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
      prevPage: page > 1 ? page - 1 : null,
      nextPage: page < totalPages ? page + 1 : null,
    };
  } catch (error) {
    console.error("Error fetching paginated business landscape issues:", error);
    return {
      docs: [],
      totalDocs: 0,
      limit: params.limit || 8,
      totalPages: 0,
      page: params.page || 1,
      pagingCounter: 1,
      hasPrevPage: false,
      hasNextPage: false,
      prevPage: null,
      nextPage: null,
    };
  }
}

/**
 * Get business landscape issue by slug with better error handling
 */
export async function getBusinessLandscapeIssueBySlug(
  slug: string
): Promise<BusinessLandscapeIssue | null> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq/";

    const response = await fetch(
      `${baseUrl}/api/business_landscape_issues?where[slug][equals]=${encodeURIComponent(
        slug
      )}&where[status][equals]=published&depth=3&limit=1`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch business landscape issue: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    const issue = data.docs[0] || null;

    return issue;
  } catch (error) {
    console.error("Error fetching business landscape issue:", error);
    return null;
  }
}

/**
 * Get articles for an issue with better filtering
 */
export async function getBusinessLandscapeArticlesByIssue(
  issueId: string
): Promise<BusinessLandscapeArticle[]> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq/";

    const response = await fetch(
      `${baseUrl}/api/business_landscape_issues/${issueId}?depth=3`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch issue with articles: ${response.status} ${response.statusText}`
      );
    }

    const issue = await response.json();

    // Filter articles to only include published ones and handle mixed types
    const publishedArticles = (issue.articles || []).filter(
      (article: string | BusinessLandscapeArticle) => {
        // Skip string IDs (not fully populated)
        if (typeof article === "string") {
          return false;
        }
        // Only include published articles
        return (
          article &&
          typeof article === "object" &&
          article.status === "published"
        );
      }
    );

    return publishedArticles;
  } catch (error) {
    console.error("Error fetching business landscape articles:", error);
    return [];
  }
}

/**
 * Direct article fetching instead of nested lookup
 *
 * This approach fixes white screen issues by:
 * 1. Using direct API calls instead of nested data traversal
 * 2. Better error handling and validation
 * 3. Consistent data structure handling
 * 4. Validation of issue-article relationship
 */
export async function getBusinessLandscapeArticleBySlug(
  issueSlug: string,
  articleSlug: string
): Promise<BusinessLandscapeArticle | null> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq/";

    // Step 1: Get the article directly by slug (only for content articles)
    const articleResponse = await fetch(
      `${baseUrl}/api/business_landscape_articles?where[slug][equals]=${encodeURIComponent(
        articleSlug
      )}&where[status][equals]=published&where[articleType][equals]=content&depth=2&limit=1`
    );

    if (!articleResponse.ok) {
      return null;
    }

    const articleData = await articleResponse.json();
    const article = articleData.docs[0];

    if (!article) {
      return null;
    }

    // PDF articles don't have individual pages, so we only handle content articles here
    if (article.articleType === "pdf") {
      return null;
    }

    // Step 2: Verify the article belongs to the specified issue
    const issueResponse = await fetch(
      `${baseUrl}/api/business_landscape_issues?where[slug][equals]=${encodeURIComponent(
        issueSlug
      )}&where[status][equals]=published&depth=1&limit=1`
    );

    if (!issueResponse.ok) {
      // Return article anyway if we can't verify issue (degraded mode)
      return article;
    }

    const issueData = await issueResponse.json();
    const issue = issueData.docs[0];

    if (!issue) {
      return null;
    }

    // Step 3: Verify article belongs to this issue
    const articleIds = (issue.articles || []).map(
      (a: string | BusinessLandscapeArticle) =>
        typeof a === "string" ? a : a.id
    );

    if (!articleIds.includes(article.id)) {
      return null;
    }

    return article;
  } catch (error) {
    console.error("Error fetching business landscape article:", error);
    return null;
  }
}

/**
 * Get all articles across all issues (for future use)
 */
export async function getAllBusinessLandscapeArticles(): Promise<
  BusinessLandscapeArticle[]
> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "https://research.kapita.iq/";

    const response = await fetch(
      `${baseUrl}/api/business_landscape_articles?where[status][equals]=published&depth=2&sort=-publishedAt`
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch articles: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    return data.docs;
  } catch (error) {
    console.error("Error fetching all business landscape articles:", error);
    return [];
  }
}
