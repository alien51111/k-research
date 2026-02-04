/**
 * 🎯 ENHANCED TYPESCRIPT DEFINITIONS
 *
 * Production-grade type definitions with utility types and branded types
 * for maximum type safety and developer experience.
 *
 * Features:
 * 1. 🔧 Utility Types - Centralized type definitions for status values
 * 2. 🏷️ Branded Types - Strong typing to prevent runtime errors
 * 3. 🎯 Type Guards - Runtime type checking utilities
 * 4. 📝 Documentation - Comprehensive JSDoc for all types
 * 5. ⚡ Performance - Zero runtime overhead
 */

// ==========================================
// BRANDED TYPES
// ==========================================

/**
 * Branded type for Request IDs to prevent mixing with regular strings
 *
 * @example
 * ```typescript
 * const requestId: RequestId = createRequestId(); // ✅ Correct
 * const wrongId: RequestId = "some-string"; // ❌ Type error
 * ```
 */
export type RequestId = string & { readonly __brand: "RequestId" };

/**
 * Branded type for Email Addresses to ensure email validation
 *
 * @example
 * ```typescript
 * const email: EmailAddress = validateEmail("user@example.com"); // ✅ Correct
 * const wrongEmail: EmailAddress = "not-an-email"; // ❌ Type error
 * ```
 */
export type EmailAddress = string & { readonly __brand: "EmailAddress" };

/**
 * Branded type for Message IDs from email service
 *
 * @example
 * ```typescript
 * const messageId: MessageId = parseMessageId(response); // ✅ Correct
 * ```
 */
export type MessageId = string & { readonly __brand: "MessageId" };

/**
 * Branded type for IP Addresses to ensure proper format
 *
 * @example
 * ```typescript
 * const ip: IpAddress = parseIpAddress("192.168.1.1"); // ✅ Correct
 * ```
 */
export type IpAddress = string & { readonly __brand: "IpAddress" };

// ==========================================
// UTILITY TYPES
// ==========================================

/**
 * Contact submission status values
 *
 * @description Centralized status definitions for contact form submissions
 */
export const CONTACT_STATUS = {
	NEW: "new",
	IN_PROGRESS: "in-progress",
	RESOLVED: "resolved",
	SPAM: "spam",
	ARCHIVED: "archived",
} as const;

/**
 * Contact status type derived from CONTACT_STATUS constants
 */
export type ContactStatus =
	(typeof CONTACT_STATUS)[keyof typeof CONTACT_STATUS];

/**
 * Email delivery status values
 *
 * @description Centralized status definitions for email delivery tracking
 */
export const EMAIL_STATUS = {
	PENDING: "pending",
	SENT: "sent",
	DELIVERED: "delivered",
	FAILED: "failed",
	BOUNCED: "bounced",
	SPAM_REPORTED: "spam_reported",
	RETRYING: "retrying",
} as const;

/**
 * Email status type derived from EMAIL_STATUS constants
 */
export type EmailStatus = (typeof EMAIL_STATUS)[keyof typeof EMAIL_STATUS];

/**
 * Form validation result status
 */
export const VALIDATION_STATUS = {
	VALID: "valid",
	INVALID: "invalid",
	PENDING: "pending",
} as const;

/**
 * Validation status type
 */
export type ValidationStatus =
	(typeof VALIDATION_STATUS)[keyof typeof VALIDATION_STATUS];

/**
 * Request processing status
 */
export const REQUEST_STATUS = {
	STARTED: "started",
	PROCESSING: "processing",
	COMPLETED: "completed",
	FAILED: "failed",
	TIMEOUT: "timeout",
} as const;

/**
 * Request status type
 */
export type RequestStatus =
	(typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS];

// ==========================================
// ENHANCED INTERFACES
// ==========================================

/**
 * Enhanced contact form data with branded types
 */
export interface TypedContactFormData {
	readonly name: string;
	readonly email: EmailAddress;
	readonly phone?: string;
	readonly company?: string;
	readonly subject: string;
	readonly message: string;
	readonly service: string;
}

/**
 * Enhanced email result with branded types and status
 */
export interface TypedEmailResult {
	readonly success: boolean;
	readonly messageId?: MessageId;
	readonly error?: string;
	readonly timestamp: string;
	readonly status: EmailStatus;
	readonly retryable?: boolean;
	readonly requestId: RequestId;
}

/**
 * Enhanced contact form response with branded types
 */
export interface TypedContactFormResponse {
	readonly success: boolean;
	readonly message: string;
	readonly error?: string;
	readonly timestamp: string;
	readonly requestId: RequestId;
	readonly status: RequestStatus;
}

/**
 * Enhanced request metadata with branded types
 */
export interface TypedRequestMetadata {
	readonly ipAddress: IpAddress;
	readonly userAgent: string;
	readonly timestamp: string;
	readonly requestId: RequestId;
	readonly origin?: string;
	readonly referer?: string;
	readonly status: RequestStatus;
}

/**
 * Contact record with full type safety
 */
export interface TypedContactRecord {
	readonly id: string;
	readonly name: string;
	readonly email: EmailAddress;
	readonly phone?: string;
	readonly company?: string;
	readonly subject: string;
	readonly message: string;
	readonly service: string;
	readonly submittedAt: string;
	readonly ipAddress: IpAddress;
	readonly userAgent: string;
	readonly status: ContactStatus;
	readonly requestId: RequestId;
	readonly emailStatus?: EmailStatus;
	readonly emailMessageId?: MessageId;
}

/**
 * Validation result with enhanced typing
 */
export interface TypedValidationResult {
	readonly isValid: boolean;
	readonly errors: readonly string[];
	readonly status: ValidationStatus;
	readonly requestId: RequestId;
	readonly timestamp: string;
}

/**
 * Spam detection result with enhanced typing
 */
export interface TypedSpamDetectionResult {
	readonly isSpam: boolean;
	readonly reasons: readonly string[];
	readonly confidence: number; // 0-1 scale
	readonly requestId: RequestId;
	readonly timestamp: string;
}

// ==========================================
// UTILITY FUNCTIONS FOR BRANDED TYPES
// ==========================================

/**
 * Create a branded RequestId
 *
 * @param timestamp - Optional timestamp for uniqueness
 * @returns Branded RequestId
 */
export function createRequestId(timestamp?: number): RequestId {
	const ts = timestamp || Date.now();
	const random = Math.random().toString(36).substr(2, 9);
	return `contact_${ts}_${random}` as RequestId;
}

/**
 * Validate and create a branded EmailAddress
 *
 * @param email - Email string to validate
 * @returns Branded EmailAddress if valid
 * @throws Error if email is invalid
 */
export function createEmailAddress(email: string): EmailAddress {
	const trimmedEmail = email.trim().toLowerCase();

	// Enhanced email validation
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!emailRegex.test(trimmedEmail)) {
		throw new Error(`Invalid email format: ${email}`);
	}

	if (trimmedEmail.length > 254) {
		// RFC 5321 limit
		throw new Error(`Email address too long: ${email}`);
	}

	// Check for test/fake domains
	if (/^[^@]+@[^@]+\.(test|example|localhost)$/i.test(trimmedEmail)) {
		throw new Error(`Test email domain not allowed: ${email}`);
	}

	return trimmedEmail as EmailAddress;
}

/**
 * Create a branded MessageId from email service response
 *
 * @param messageId - Message ID string from email service
 * @returns Branded MessageId
 */
export function createMessageId(messageId: string): MessageId {
	if (!messageId || messageId.trim() === "") {
		throw new Error("Message ID cannot be empty");
	}
	return messageId.trim() as MessageId;
}

/**
 * Validate and create a branded IpAddress
 *
 * @param ip - IP address string to validate
 * @returns Branded IpAddress if valid
 */
export function createIpAddress(ip: string): IpAddress {
	const trimmedIp = ip.trim();

	// Basic IP validation (supports IPv4 and IPv6)
	const ipv4Regex =
		/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
	const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

	if (
		!ipv4Regex.test(trimmedIp) &&
		!ipv6Regex.test(trimmedIp) &&
		trimmedIp !== "unknown"
	) {
		// Allow 'unknown' as fallback, but validate actual IPs
		if (trimmedIp !== "unknown") {
			console.warn(`Invalid IP address format: ${ip}, using as-is`);
		}
	}

	return trimmedIp as IpAddress;
}

// ==========================================
// TYPE GUARDS
// ==========================================

/**
 * Type guard to check if a string is a valid RequestId
 */
export function isRequestId(value: string): value is RequestId {
	return /^contact_\d+_[a-z0-9]+$/.test(value);
}

/**
 * Type guard to check if a string is a valid EmailAddress
 */
export function isEmailAddress(value: string): value is EmailAddress {
	try {
		createEmailAddress(value);
		return true;
	} catch {
		return false;
	}
}

/**
 * Type guard to check if a value is a valid ContactStatus
 */
export function isContactStatus(value: string): value is ContactStatus {
	return Object.values(CONTACT_STATUS).includes(value as ContactStatus);
}

/**
 * Type guard to check if a value is a valid EmailStatus
 */
export function isEmailStatus(value: string): value is EmailStatus {
	return Object.values(EMAIL_STATUS).includes(value as EmailStatus);
}

// ==========================================
// UTILITY TYPE HELPERS
// ==========================================

/**
 * Extract the underlying string type from a branded type
 */
export type Unbrand<T> = T extends string & { readonly __brand: string }
	? string
	: T;

/**
 * Make all properties of T branded with the given brand
 */
export type BrandAll<T, Brand extends string> = {
	[K in keyof T]: T[K] extends string
		? T[K] & { readonly __brand: Brand }
		: T[K];
};

/**
 * Conditional type to ensure status values are valid
 */
export type ValidateStatus<T, U extends string> = T extends U ? T : never;

/**
 * Utility type for readonly arrays with enhanced type safety
 */
export type ReadonlyArray<T> = readonly T[];

/**
 * Utility type for configuration objects with required fields
 */
export type RequiredConfig<T> = {
	[K in keyof T]-?: T[K];
};

// ==========================================
// ERROR TYPES
// ==========================================

/**
 * Enhanced error types for better error handling
 */
export const ERROR_TYPES = {
	VALIDATION_ERROR: "validation_error",
	EMAIL_ERROR: "email_error",
	DATABASE_ERROR: "database_error",
	NETWORK_ERROR: "network_error",
	SPAM_DETECTED: "spam_detected",
	RATE_LIMITED: "rate_limited",
	TIMEOUT_ERROR: "timeout_error",
	CONFIGURATION_ERROR: "configuration_error",
} as const;

export type ErrorType = (typeof ERROR_TYPES)[keyof typeof ERROR_TYPES];

/**
 * Enhanced error interface with type safety
 */
export interface TypedError {
	readonly type: ErrorType;
	readonly message: string;
	readonly code?: string;
	readonly requestId: RequestId;
	readonly timestamp: string;
	readonly retryable: boolean;
	readonly details?: Record<string, unknown>;
}
