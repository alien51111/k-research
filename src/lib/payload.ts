import { HeroSlide } from "@/payload-types";

/**
 * Client-side Payload CMS API wrapper
 *
 * Provides a simplified interface for interacting with Payload CMS from the client-side.
 * All methods include proper error handling and type safety.
 *
 * @constant {Object} payload
 */
export const payload = {
	/**
	 * Fetches documents from a Payload CMS collection
	 *
	 * @param {Object} params - Query parameters
	 * @param {string} params.collection - Name of the collection to query
	 * @param {string} [params.sort] - Sort field (e.g., "order", "-createdAt")
	 * @param {number} [params.limit] - Maximum number of documents to return
	 * @param {Record<string, string | number | boolean>} [params.where] - Query conditions
	 * @returns {Promise<Object>} Response object containing docs array and metadata
	 * @throws {Error} When the API request fails
	 */
	find: async ({
		collection,
		sort,
		limit,
		where,
	}: {
		collection: string;
		sort?: string;
		limit?: number;
		where?: Record<string, string | number | boolean>;
	}) => {
		const params = new URLSearchParams();

		if (sort) params.append("sort", sort);
		if (limit) params.append("limit", limit.toString());
		if (where) {
			// Handle where conditions by flattening them into query params
			Object.entries(where).forEach(([key, value]) => {
				if (value !== undefined && value !== null) {
					params.append(`where[${key}]`, value.toString());
				}
			});
		}

		const queryString = params.toString();
		const response = await fetch(
			`/api/${collection}${queryString ? `?${queryString}` : ""}`
		);

		if (!response.ok) {
			throw new Error(
				`Failed to fetch ${collection}: ${response.status} ${response.statusText}`
			);
		}

		return response.json();
	},

	/**
	 * Creates a new document in a Payload CMS collection
	 *
	 * @param {Object} params - Creation parameters
	 * @param {string} params.collection - Name of the collection
	 * @param {Partial<HeroSlide>} params.data - Document data to create
	 * @returns {Promise<Object>} Created document
	 * @throws {Error} When the API request fails
	 */
	create: async ({
		collection,
		data,
	}: {
		collection: string;
		data: Partial<HeroSlide>;
	}) => {
		const response = await fetch(`/api/${collection}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(data),
		});

		if (!response.ok) {
			throw new Error(
				`Failed to create ${collection}: ${response.status} ${response.statusText}`
			);
		}

		return response.json();
	},

	/**
	 * Updates an existing document in a Payload CMS collection
	 *
	 * @param {Object} params - Update parameters
	 * @param {string} params.collection - Name of the collection
	 * @param {string} params.id - Document ID to update
	 * @param {Partial<HeroSlide>} params.data - Updated document data
	 * @returns {Promise<Object>} Updated document
	 * @throws {Error} When the API request fails
	 */
	update: async ({
		collection,
		id,
		data,
	}: {
		collection: string;
		id: string;
		data: Partial<HeroSlide>;
	}) => {
		const response = await fetch(`/api/${collection}/${id}`, {
			method: "PATCH",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(data),
		});

		if (!response.ok) {
			throw new Error(
				`Failed to update ${collection}: ${response.status} ${response.statusText}`
			);
		}

		return response.json();
	},

	/**
	 * Deletes a document from a Payload CMS collection
	 *
	 * @param {Object} params - Deletion parameters
	 * @param {string} params.collection - Name of the collection
	 * @param {string} params.id - Document ID to delete
	 * @returns {Promise<Object>} Deletion confirmation
	 * @throws {Error} When the API request fails
	 */
	delete: async ({ collection, id }: { collection: string; id: string }) => {
		const response = await fetch(`/api/${collection}/${id}`, {
			method: "DELETE",
		});

		if (!response.ok) {
			throw new Error(
				`Failed to delete ${collection}: ${response.status} ${response.statusText}`
			);
		}

		return response.json();
	},
};
