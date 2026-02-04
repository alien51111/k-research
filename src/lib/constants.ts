/**
 * 🔧 SHARED CONSTANTS AND CONFIGURATION
 *
 * Production-ready constants for form validation, business logic, and configuration.
 * Centralized for consistency and easy maintenance.
 */

// Contact form validation limits
export const VALIDATION_LIMITS = {
	name: { min: 2, max: 100 },
	subject: { min: 3, max: 200 },
	message: { min: 10, max: 5000 },
	phone: { max: 20 },
	company: { max: 100 },
	email: { max: 254 }, // RFC 5321 limit
} as const;

// Valid service options for contact form
export const VALID_SERVICES = [
	"general",
	"market-research",
	"research-products",
	"magazine",
	"idata",
	"partnership",
] as const;

export type ValidService = (typeof VALID_SERVICES)[number];

// Service display labels
export const SERVICE_LABELS: Readonly<Record<ValidService, string>> = {
	general: "General Inquiry",
	"market-research": "Market Research Services",
	"research-products": "Research Products",
	magazine: "Business Landscape Magazine",
	idata: "iData Services",
	partnership: "Partnership/Collaboration",
} as const;

// Spam detection patterns
export const SPAM_PATTERNS = [
	/\b(viagra|casino|loan|lottery|winner|prize|million|inheritance)\b/i,
	/\b(click here|urgent|act now|limited time|guaranteed)\b/i,
	/(https?:\/\/[^\s]+){3,}/i, // Multiple URLs
	/(.)\1{10,}/i, // Repeated characters
] as const;

// Email configuration defaults
export const EMAIL_CONFIG = {
	timeout: 30000, // 30 seconds
	fromName: "KAPITA Research",
	toName: "KAPITA Team",
} as const;

// Request tracking configuration
export const REQUEST_CONFIG = {
	maxRetries: 3,
	timeoutMs: 60000, // 60 seconds for form submission
} as const;

/**
 * CMS Query Limits Configuration
 *
 * Defines maximum number of records to fetch from Payload CMS collections.
 * These limits prevent performance issues and ensure optimal loading times.
 *
 * @constant {Object} CMS_LIMITS
 * @property {number} clientLogos - Maximum client logos to display (100 provides good balance of capacity vs performance)
 * @property {number} testimonials - Maximum testimonials to fetch (20 is sufficient for most use cases)
 * @property {number} publications - Maximum publications to fetch (100 allows for extensive content)
 */
export const CMS_LIMITS = {
	clientLogos: 100, // High enough for most business needs while maintaining performance
	testimonials: 20, // Reasonable limit for testimonials
	publications: 100, // Higher limit for publications
} as const;

// ==========================================
// COMPATIBILITY EXPORTS
// ==========================================

// Export enhanced types for optional use
export type {
	EmailAddress,
	RequestId,
	IpAddress,
	MessageId,
	ContactStatus,
	EmailStatus,
	RequestStatus,
} from "@/types/enhanced";

export {
	CONTACT_STATUS,
	EMAIL_STATUS,
	REQUEST_STATUS,
	createEmailAddress,
	createRequestId,
	createIpAddress,
	createMessageId,
} from "@/types/enhanced";

// Legacy function for backward compatibility
export function generateRequestId(): string {
	const timestamp = Date.now();
	const random = Math.random().toString(36).substr(2, 9);
	return `contact_${timestamp}_${random}`;
}
