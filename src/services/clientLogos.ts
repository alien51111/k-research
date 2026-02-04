import { payload } from "@/lib/payload";
import { CMS_LIMITS } from "@/lib/constants";

export interface ClientLogo {
	id: string;
	name: string;
	logo: {
		url: string;
		alt?: string;
	};
	order: number;
	isActive: boolean;
	website?: string;
}

/**
 * Fetches all active client logos from Payload CMS
 *
 * How it works:
 * 1. Fetches from the 'client-logos' collection
 * 2. Filters for active logos only
 * 3. Sorts by order field for consistent display
 * 4. Returns properly typed client logo data
 */
export async function getClientLogos(): Promise<ClientLogo[]> {
	try {
		const response = await payload.find({
			collection: "client-logos",
			sort: "order",
			limit: CMS_LIMITS.clientLogos, // Use configurable limit from constants
		});

		// Check if response and docs exist
		if (!response || !response.docs || !Array.isArray(response.docs)) {
			console.warn("Client logos collection not found or empty");
			return [];
		}

		// Filter active logos and add unique IDs based on index
		const activeLogos = response.docs
			.filter((logo: ClientLogo) => logo.isActive !== false)
			.map((logo: ClientLogo, index: number) => ({
				...logo,
				id: `client-logo-${index}`,
			}));

		return activeLogos;
	} catch (error) {
		console.error("Error fetching client logos:", error);
		// Return empty array if collection doesn't exist or fetch fails
		return [];
	}
}
