import { MailerSend, EmailParams, Sender, Recipient } from "mailersend";
import { SERVICE_LABELS, EMAIL_CONFIG } from "./constants";
import {
	type EmailAddress,
	type MessageId,
	type RequestId,
	type EmailStatus,
	EMAIL_STATUS,
	createMessageId,
} from "@/types/enhanced";

/**
 * 📧 PRODUCTION-READY EMAIL SERVICE
 *
 * Enterprise-grade email service for contact form notifications via MailerSend.
 *
 * Production Features:
 * 1. 🔐 Secure configuration validation
 * 2. 📧 Professional responsive email templates
 * 3. 🚨 Comprehensive error handling with proper logging
 * 4. 🛡️ Input sanitization and XSS protection
 * 5. ⚡ Performance optimizations
 * 6. 📊 Structured logging for monitoring
 * 7. 🔄 Graceful fallback handling
 * 8. ✅ Type-safe implementation with strict validation
 */

// Service configuration with validation
interface EmailConfig {
	apiKey: string;
	fromEmail: string;
	toEmail: string;
	fromName: string;
	toName: string;
	timeout: number;
}

// Validate and initialize configuration
function getEmailConfig(): EmailConfig {
	const config = {
		apiKey: process.env.MAILERSEND_API_TOKEN?.trim(),
		fromEmail: process.env.MAIL_FROM?.trim(),
		toEmail: process.env.MAIL_TO?.trim(),
		fromName: EMAIL_CONFIG.fromName,
		toName: EMAIL_CONFIG.toName,
		timeout: EMAIL_CONFIG.timeout,
	};

	// Validate required environment variables
	if (!config.apiKey) {
		throw new Error("MAILERSEND_API_TOKEN environment variable is required");
	}
	if (!config.fromEmail) {
		throw new Error("MAIL_FROM environment variable is required");
	}
	if (!config.toEmail) {
		throw new Error("MAIL_TO environment variable is required");
	}

	// Validate email formats
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(config.fromEmail)) {
		throw new Error("MAIL_FROM must be a valid email address");
	}
	if (!emailRegex.test(config.toEmail)) {
		throw new Error("MAIL_TO must be a valid email address");
	}

	return config as EmailConfig;
}

// Initialize MailerSend client with error handling
let mailerSend: MailerSend | null = null;
let configCache: EmailConfig | null = null;

function getMailerSendClient(): { client: MailerSend; config: EmailConfig } {
	try {
		if (!configCache) {
			configCache = getEmailConfig();
		}

		if (!mailerSend) {
			mailerSend = new MailerSend({
				apiKey: configCache.apiKey,
			});
		}

		return { client: mailerSend, config: configCache };
	} catch (error) {
		throw new Error(
			`Email service initialization failed: ${
				error instanceof Error ? error.message : "Unknown error"
			}`
		);
	}
}

// Enhanced interfaces with branded types
export interface ContactFormEmailData {
	readonly name: string;
	readonly email: EmailAddress;
	readonly phone?: string;
	readonly company?: string;
	readonly subject: string;
	readonly message: string;
	readonly service: string;
	readonly submittedAt: string;
	readonly ipAddress: string;
	readonly userAgent: string;
	readonly requestId: RequestId;
}

export interface EmailResult {
	readonly success: boolean;
	readonly messageId?: MessageId;
	readonly error?: string;
	readonly timestamp: string;
	readonly status: EmailStatus;
	readonly retryable?: boolean;
	readonly requestId: RequestId;
}

/**
 * Send contact form notification email with production-grade error handling
 */
export async function sendContactFormNotification(
	formData: ContactFormEmailData
): Promise<EmailResult> {
	const timestamp = new Date().toISOString();
	const startTime = Date.now();

	try {
		// Input validation
		validateEmailData(formData);

		// Get configured client
		const { client, config } = getMailerSendClient();

		// Generate email content
		const emailSubject = sanitizeSubject(formData.subject);
		const emailHtml = generateContactEmailHtml(formData);
		const emailText = generateContactEmailText(formData);

		// Create email parameters with proper error handling
		const sentFrom = new Sender(config.fromEmail, config.fromName);
		const recipients = [new Recipient(config.toEmail, config.toName)];

		const emailParams = new EmailParams()
			.setFrom(sentFrom)
			.setTo(recipients)
			.setSubject(emailSubject)
			.setHtml(emailHtml)
			.setText(emailText)
			.setReplyTo(new Recipient(formData.email, formData.name));

		// Send email with timeout handling
		const response = await Promise.race([
			client.email.send(emailParams),
			new Promise((_, reject) =>
				setTimeout(
					() => reject(new Error("Email sending timeout")),
					config.timeout
				)
			),
		]);

		// Extract message ID from response
		const rawMessageId =
			(
				response as {
					headers?: Record<string, unknown>;
					body?: Record<string, unknown>;
				}
			)?.headers?.["x-message-id"] ||
			(
				response as {
					headers?: Record<string, unknown>;
					body?: Record<string, unknown>;
				}
			)?.body?.message_id ||
			"unknown";

		const messageId = createMessageId(String(rawMessageId));
		const duration = Date.now() - startTime;

		// Structured logging for monitoring
		console.log("✅ Email notification sent successfully", {
			messageId,
			email: formData.email,
			service: formData.service,
			duration,
			timestamp,
			requestId: formData.requestId,
		});

		return {
			success: true,
			messageId,
			timestamp,
			status: EMAIL_STATUS.SENT,
			requestId: formData.requestId,
		};
	} catch (error) {
		const duration = Date.now() - startTime;
		const errorMessage =
			error instanceof Error ? error.message : "Unknown email error";

		// Determine if error is retryable
		const retryable = isRetryableError(error);

		// Structured error logging
		console.error("❌ Email notification failed", {
			error: errorMessage,
			email: formData.email,
			service: formData.service,
			duration,
			timestamp,
			retryable,
			stack: error instanceof Error ? error.stack : undefined,
		});

		return {
			success: false,
			error: errorMessage,
			timestamp,
			status: retryable ? EMAIL_STATUS.RETRYING : EMAIL_STATUS.FAILED,
			retryable,
			requestId: formData.requestId,
		};
	}
}

/**
 * Validate email data before processing
 */
function validateEmailData(data: ContactFormEmailData): void {
	if (!data.name?.trim()) {
		throw new Error("Name is required");
	}
	if (!data.email) {
		throw new Error("Email is required");
	}
	if (!data.subject?.trim()) {
		throw new Error("Subject is required");
	}
	if (!data.message?.trim()) {
		throw new Error("Message is required");
	}
	if (!data.requestId) {
		throw new Error("Request ID is required");
	}

	// Email is already validated as EmailAddress branded type
	// Additional length validation
	if (data.name.length > 100) {
		throw new Error("Name too long");
	}
	if (data.subject.length > 200) {
		throw new Error("Subject too long");
	}
	if (data.message.length > 5000) {
		throw new Error("Message too long");
	}
}

/**
 * Sanitize email subject to prevent issues
 */
function sanitizeSubject(subject: string): string {
	return `New Contact Form: ${subject.replace(/[\r\n\t]/g, " ").trim()}`;
}

/**
 * Determine if an error is retryable
 */
function isRetryableError(error: unknown): boolean {
	if (!(error instanceof Error)) return false;

	const retryablePatterns = [
		/timeout/i,
		/network/i,
		/connection/i,
		/502/,
		/503/,
		/504/,
		/rate limit/i,
	];

	return retryablePatterns.some((pattern) => pattern.test(error.message));
}

/**
 * Enhanced HTML escaping with comprehensive coverage
 */
function escapeHtml(text: string): string {
	if (!text) return "";

	const escapeMap: Record<string, string> = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#x27;",
		"/": "&#x2F;",
		"`": "&#x60;",
		"=": "&#x3D;",
	};

	return text.replace(/[&<>"'`=/]/g, (char) => escapeMap[char] || char);
}

/**
 * Format timestamp consistently across all functions
 */
function formatTimestamp(isoString: string): string {
	try {
		return new Date(isoString).toLocaleString("en-US", {
			timeZone: "Asia/Baghdad",
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			timeZoneName: "short",
		});
	} catch {
		return isoString; // Fallback to original string if parsing fails
	}
}

/**
 * Generate production-ready HTML email template
 */
function generateContactEmailHtml(data: ContactFormEmailData): string {
	const serviceLabel = SERVICE_LABELS[data.service] || escapeHtml(data.service);
	const formattedTimestamp = formatTimestamp(data.submittedAt);

	return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<title>New Contact Form Submission</title>
	<!--[if mso]>
	<noscript>
		<xml>
			<o:OfficeDocumentSettings>
				<o:PixelsPerInch>96</o:PixelsPerInch>
			</o:OfficeDocumentSettings>
		</xml>
	</noscript>
	<![endif]-->
	<style>
		/* Reset styles */
		body, table, td, p, a { margin: 0; padding: 0; border: 0; outline: 0; }
		img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
		table { border-collapse: collapse !important; }
		
		/* Base styles */
		body {
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
			line-height: 1.6;
			color: #333333;
			background-color: #f8f9fa;
			margin: 0;
			padding: 20px;
			width: 100% !important;
			min-width: 100%;
			-webkit-text-size-adjust: 100%;
			-ms-text-size-adjust: 100%;
		}
		
		.container {
			max-width: 600px;
			margin: 0 auto;
			background-color: #ffffff;
			border-radius: 8px;
			box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
			overflow: hidden;
		}
		
		.header {
			background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
			color: #ffffff;
			padding: 30px;
			text-align: center;
		}
		
		.header h1 {
			margin: 0;
			font-size: 24px;
			font-weight: 600;
			line-height: 1.2;
		}
		
		.header p {
			margin: 8px 0 0 0;
			font-size: 16px;
			opacity: 0.9;
		}
		
		.content {
			padding: 30px;
		}
		
		.field {
			margin-bottom: 20px;
		}
		
		.field-label {
			font-weight: 600;
			color: #495057;
			margin-bottom: 5px;
			display: block;
			font-size: 14px;
		}
		
		.field-value {
			background-color: #f8f9fa;
			padding: 12px;
			border-radius: 6px;
			border-left: 4px solid #667eea;
			word-wrap: break-word;
			word-break: break-word;
		}
		
		.field-value a {
			color: #667eea;
			text-decoration: none;
		}
		
		.field-value a:hover {
			text-decoration: underline;
		}
		
		.message-field {
			background-color: #ffffff;
			border: 1px solid #dee2e6;
			padding: 15px;
			border-radius: 6px;
			white-space: pre-wrap;
			word-wrap: break-word;
			max-height: 300px;
			overflow-y: auto;
		}
		
		.meta-info {
			background-color: #f8f9fa;
			padding: 20px;
			border-top: 1px solid #dee2e6;
			font-size: 12px;
			color: #6c757d;
			line-height: 1.4;
		}
		
		.urgent {
			background-color: #fff3cd;
			border-left-color: #ffc107;
		}
		
		.priority-high {
			border-left-color: #dc3545;
			background-color: #f8d7da;
		}
		
		/* Responsive styles */
		@media only screen and (max-width: 600px) {
			.container {
				margin: 10px;
				border-radius: 4px;
			}
			.content {
				padding: 20px;
			}
			.header {
				padding: 20px;
			}
			.header h1 {
				font-size: 20px;
			}
		}
	</style>
</head>
<body>
	<div class="container">
		<div class="header">
			<h1>📞 New Contact Form Submission</h1>
			<p>KAPITA Research Website</p>
		</div>
		
		<div class="content">
			<div class="field">
				<span class="field-label">👤 Full Name</span>
				<div class="field-value">${escapeHtml(data.name)}</div>
			</div>

			<div class="field">
				<span class="field-label">📧 Email Address</span>
				<div class="field-value">
					<a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>
				</div>
			</div>

			${
				data.phone
					? `
			<div class="field">
				<span class="field-label">📱 Phone Number</span>
				<div class="field-value">
					<a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a>
				</div>
			</div>
			`
					: ""
			}

			${
				data.company
					? `
			<div class="field">
				<span class="field-label">🏢 Company</span>
				<div class="field-value">${escapeHtml(data.company)}</div>
			</div>
			`
					: ""
			}

			<div class="field">
				<span class="field-label">🎯 Service of Interest</span>
				<div class="field-value">${serviceLabel}</div>
			</div>

			<div class="field">
				<span class="field-label">📝 Subject</span>
				<div class="field-value ${
					data.service === "partnership" ? "urgent" : ""
				}">${escapeHtml(data.subject)}</div>
			</div>

			<div class="field">
				<span class="field-label">💬 Message</span>
				<div class="message-field">${escapeHtml(data.message)}</div>
			</div>

			<div class="field">
				<span class="field-label">⏰ Submitted At</span>
				<div class="field-value">${formattedTimestamp}</div>
			</div>
		</div>

		<div class="meta-info">
			<strong>📊 Submission Details:</strong><br>
			<strong>IP Address:</strong> ${escapeHtml(data.ipAddress)}<br>
			<strong>User Agent:</strong> ${escapeHtml(data.userAgent.substring(0, 200))}${
		data.userAgent.length > 200 ? "..." : ""
	}<br>
			<strong>Timestamp:</strong> ${escapeHtml(data.submittedAt)}
		</div>
	</div>
</body>
</html>`.trim();
}

/**
 * Generate production-ready plain text email
 */
function generateContactEmailText(data: ContactFormEmailData): string {
	const serviceLabel = SERVICE_LABELS[data.service] || data.service;
	const formattedTimestamp = formatTimestamp(data.submittedAt);

	let text = `NEW CONTACT FORM SUBMISSION - KAPITA Research
========================================

CONTACT DETAILS:
👤 Name: ${data.name}
📧 Email: ${data.email}`;

	if (data.phone) {
		text += `\n📱 Phone: ${data.phone}`;
	}

	if (data.company) {
		text += `\n🏢 Company: ${data.company}`;
	}

	text += `

INQUIRY DETAILS:
🎯 Service: ${serviceLabel}
📝 Subject: ${data.subject}

💬 MESSAGE:
${data.message}

SUBMISSION INFO:
⏰ Submitted: ${formattedTimestamp}
🌐 IP Address: ${data.ipAddress}
🖥️ User Agent: ${data.userAgent}

========================================
Reply directly to this email to respond to ${data.name}.

This is an automated notification from the KAPITA Research website contact form.`;

	return text;
}
