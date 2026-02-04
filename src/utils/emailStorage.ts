/**
 * 📧 EMAIL STORAGE UTILITIES
 * 
 * This utility provides clean and secure email storage management using localStorage.
 * 
 * Features:
 * 1. 🔒 Secure email storage with validation
 * 2. 🧹 Automatic cleanup and sanitization
 * 3. ⏰ Optional expiration handling
 * 4. 🎯 Type-safe operations
 * 5. 🔄 Easy integration with PDF access flow
 * 
 * Best Practices:
 * - Always validate email before storing
 * - Handle localStorage unavailability gracefully
 * - Provide fallback mechanisms
 * - Clear sensitive data when needed
 */

export interface StoredEmailData {
  email: string;
  timestamp: number;
  expiresAt?: number;
}

const EMAIL_STORAGE_KEY = 'kapita_user_email';
const EMAIL_EXPIRY_DAYS = 30; // Email expires after 30 days

/**
 * Validates email format using the same validation as the PDF access form
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return false;
  
  // Check for disposable email domains
  const disposableEmailDomains = [
    "tempmail.org",
    "10minutemail.com",
    "guerrillamail.com",
    "mailinator.com",
    "throwaway.email",
    "temp-mail.org",
    "guerrilla-mail.com",
    "sharklasers.com",
    "1secmail.com",
    "dispostable.com",
    "tempail.com",
    "24hourmail.com",
    "burnermail.io",
    "trashmail.com",
  ];
  
  const emailDomain = email.split("@")[1]?.toLowerCase();
  if (emailDomain && disposableEmailDomains.includes(emailDomain)) {
    return false;
  }
  
  // Check for suspicious patterns
  const suspiciousPatterns = [
    /test@/i,
    /fake@/i,
    /demo@/i,
    /example@/i,
    /noreply@/i,
    /^test\d*@/i,
    /^fake\d*@/i,
  ];
  
  return !suspiciousPatterns.some((pattern) => pattern.test(email));
}

/**
 * Sanitizes email by trimming and converting to lowercase
 */
export function sanitizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Checks if localStorage is available in the current environment
 */
export function isLocalStorageAvailable(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Stores user email in localStorage with validation and expiration
 */
export function storeUserEmail(email: string): { success: boolean; message: string } {
  try {
    // Check if localStorage is available
    if (!isLocalStorageAvailable()) {
      return {
        success: false,
        message: 'Local storage is not available in this environment'
      };
    }
    
    // Sanitize and validate email
    const sanitizedEmail = sanitizeEmail(email);
    
    if (!isValidEmail(sanitizedEmail)) {
      return {
        success: false,
        message: 'Please enter a valid email address'
      };
    }
    
    // Create storage data with expiration
    const now = Date.now();
    const expiresAt = now + (EMAIL_EXPIRY_DAYS * 24 * 60 * 60 * 1000);
    
    const emailData: StoredEmailData = {
      email: sanitizedEmail,
      timestamp: now,
      expiresAt
    };
    
    // Store in localStorage
    localStorage.setItem(EMAIL_STORAGE_KEY, JSON.stringify(emailData));
    
    return {
      success: true,
      message: 'Email stored successfully'
    };
  } catch (error) {
    console.error('Error storing email:', error);
    return {
      success: false,
      message: 'Failed to store email. Please try again.'
    };
  }
}

/**
 * Retrieves stored user email if valid and not expired
 */
export function getStoredUserEmail(): string | null {
  try {
    // Check if localStorage is available
    if (!isLocalStorageAvailable()) {
      return null;
    }
    
    const storedData = localStorage.getItem(EMAIL_STORAGE_KEY);
    if (!storedData) {
      return null;
    }
    
    const emailData: StoredEmailData = JSON.parse(storedData);
    
    // Check if email data is valid
    if (!emailData.email || !emailData.timestamp) {
      clearStoredEmail();
      return null;
    }
    
    // Check if email has expired
    if (emailData.expiresAt && Date.now() > emailData.expiresAt) {
      clearStoredEmail();
      return null;
    }
    
    // Validate email format (in case validation rules changed)
    if (!isValidEmail(emailData.email)) {
      clearStoredEmail();
      return null;
    }
    
    return emailData.email;
  } catch (error) {
    console.error('Error retrieving stored email:', error);
    clearStoredEmail(); // Clear corrupted data
    return null;
  }
}

/**
 * Clears stored user email from localStorage
 */
export function clearStoredEmail(): void {
  try {
    if (isLocalStorageAvailable()) {
      localStorage.removeItem(EMAIL_STORAGE_KEY);
    }
  } catch (error) {
    console.error('Error clearing stored email:', error);
  }
}

/**
 * Checks if a valid email is stored and not expired
 */
export function hasValidStoredEmail(): boolean {
  return getStoredUserEmail() !== null;
}

/**
 * Gets stored email data with metadata
 */
export function getStoredEmailData(): StoredEmailData | null {
  try {
    if (!isLocalStorageAvailable()) {
      return null;
    }
    
    const storedData = localStorage.getItem(EMAIL_STORAGE_KEY);
    if (!storedData) {
      return null;
    }
    
    const emailData: StoredEmailData = JSON.parse(storedData);
    
    // Check if email has expired
    if (emailData.expiresAt && Date.now() > emailData.expiresAt) {
      clearStoredEmail();
      return null;
    }
    
    return emailData;
  } catch (error) {
    console.error('Error retrieving stored email data:', error);
    return null;
  }
}

/**
 * Updates stored email if the new email is valid
 */
export function updateStoredEmail(newEmail: string): { success: boolean; message: string } {
  // First clear existing email
  clearStoredEmail();
  
  // Store new email
  return storeUserEmail(newEmail);
}

/**
 * Gets time remaining until email expires (in days)
 */
export function getEmailExpiryDays(): number | null {
  const emailData = getStoredEmailData();
  if (!emailData || !emailData.expiresAt) {
    return null;
  }
  
  const now = Date.now();
  const timeRemaining = emailData.expiresAt - now;
  
  if (timeRemaining <= 0) {
    return 0;
  }
  
  return Math.ceil(timeRemaining / (24 * 60 * 60 * 1000));
}
