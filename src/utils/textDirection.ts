/**
 * Text Direction Utility Functions
 * Provides comprehensive support for Arabic/RTL text detection and styling
 */

// Arabic Unicode ranges:
// - Arabic: U+0600–U+06FF
// - Arabic Supplement: U+0750–U+077F
// - Arabic Extended-A: U+08A0–U+08FF
const ARABIC_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

// Persian/Farsi specific characters (also RTL)
const PERSIAN_REGEX = /[\u06CC\u06A9\u06AF]/;

// Hebrew Unicode range: U+0590–U+05FF
const HEBREW_REGEX = /[\u0590-\u05FF]/;

// Combined RTL character detection
const RTL_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0590-\u05FF]/;

/**
 * Detects if text contains Arabic characters
 * @param text - The text to analyze
 * @returns boolean indicating if Arabic characters are present
 */
export const containsArabic = (text: string): boolean => {
  if (!text || typeof text !== "string") return false;
  return ARABIC_REGEX.test(text);
};

/**
 * Detects if text contains Persian/Farsi characters
 * @param text - The text to analyze
 * @returns boolean indicating if Persian characters are present
 */
export const containsPersian = (text: string): boolean => {
  if (!text || typeof text !== "string") return false;
  return PERSIAN_REGEX.test(text);
};

/**
 * Detects if text contains Hebrew characters
 * @param text - The text to analyze
 * @returns boolean indicating if Hebrew characters are present
 */
export const containsHebrew = (text: string): boolean => {
  if (!text || typeof text !== "string") return false;
  return HEBREW_REGEX.test(text);
};

/**
 * Detects if text contains any RTL characters
 * @param text - The text to analyze
 * @returns boolean indicating if RTL characters are present
 */
export const containsRTL = (text: string): boolean => {
  if (!text || typeof text !== "string") return false;
  return RTL_REGEX.test(text);
};

/**
 * Analyzes text content for mixed language usage
 * @param text - The text to analyze
 * @returns Object with language distribution info
 */
export const analyzeTextLanguages = (
  text: string
): {
  hasRTL: boolean;
  hasLTR: boolean;
  rtlRatio: number;
  ltrRatio: number;
  dominantDirection: "rtl" | "ltr";
} => {
  if (!text || typeof text !== "string") {
    return {
      hasRTL: false,
      hasLTR: false,
      rtlRatio: 0,
      ltrRatio: 0,
      dominantDirection: "ltr",
    };
  }

  const cleanText = text.trim();
  const totalChars = cleanText.length;

  if (totalChars === 0) {
    return {
      hasRTL: false,
      hasLTR: false,
      rtlRatio: 0,
      ltrRatio: 0,
      dominantDirection: "ltr",
    };
  }

  let rtlChars = 0;
  let ltrChars = 0;

  for (const char of cleanText) {
    if (RTL_REGEX.test(char)) {
      rtlChars++;
    } else if (/[a-zA-Z]/.test(char)) {
      ltrChars++;
    }
  }

  const rtlRatio = rtlChars / totalChars;
  const ltrRatio = ltrChars / totalChars;

  return {
    hasRTL: rtlChars > 0,
    hasLTR: ltrChars > 0,
    rtlRatio,
    ltrRatio,
    dominantDirection: rtlRatio > ltrRatio ? "rtl" : "ltr",
  };
};

/**
 * Enhanced text direction detection with threshold-based logic
 * @param text - The text to analyze
 * @param explicitDirection - Explicitly set direction (optional)
 * @param threshold - Minimum ratio for direction decision (default: 0.3)
 * @returns 'rtl' or 'ltr'
 */
export const getTextDirection = (
  text: string,
  explicitDirection?: "rtl" | "ltr" | null,
  threshold: number = 0.3
): "rtl" | "ltr" => {
  // Use explicit direction if provided
  if (explicitDirection) {
    return explicitDirection;
  }

  // Quick check for empty or null text
  if (!text || typeof text !== "string" || !text.trim()) {
    return "ltr";
  }

  const analysis = analyzeTextLanguages(text);

  // If we have strong RTL presence (above threshold), use RTL
  if (analysis.rtlRatio >= threshold) {
    return "rtl";
  }

  // If we have any RTL characters but low overall ratio,
  // still use RTL if RTL dominates over LTR
  if (analysis.hasRTL && analysis.rtlRatio > analysis.ltrRatio) {
    return "rtl";
  }

  // Default to LTR
  return "ltr";
};

/**
 * Detects if content has mixed languages requiring special handling
 * @param text - The text to analyze
 * @returns boolean indicating if content is mixed language
 */
export const hasMixedLanguageContent = (text: string): boolean => {
  const analysis = analyzeTextLanguages(text);
  return (
    analysis.hasRTL &&
    analysis.hasLTR &&
    Math.min(analysis.rtlRatio, analysis.ltrRatio) > 0.1
  ); // At least 10% of both
};

/**
 * Gets CSS classes for text direction
 * @param direction - The text direction
 * @returns CSS classes for the direction
 */
export const getDirectionClasses = (direction: "rtl" | "ltr"): string => {
  return direction === "rtl" ? "text-right" : "text-left";
};

/**
 * Gets comprehensive CSS classes for RTL/LTR layouts
 * @param direction - The text direction
 * @returns Object with various CSS classes for different layout needs
 */
export const getLayoutClasses = (direction: "rtl" | "ltr") => {
  const isRTL = direction === "rtl";

  return {
    text: isRTL ? "text-right" : "text-left",
    flexRow: isRTL ? "flex-row-reverse" : "flex-row",
    marginLeft: isRTL ? "mr-auto" : "ml-auto",
    marginRight: isRTL ? "ml-auto" : "mr-auto",
    paddingLeft: isRTL ? "pr-4" : "pl-4",
    paddingRight: isRTL ? "pl-4" : "pr-4",
    borderLeft: isRTL ? "border-r" : "border-l",
    borderRight: isRTL ? "border-l" : "border-r",
    roundedLeft: isRTL ? "rounded-r" : "rounded-l",
    roundedRight: isRTL ? "rounded-l" : "rounded-r",
  };
};

/**
 * Detects text direction from rich text data structure
 * @param data - Rich text data with potential direction property
 * @returns The detected or explicit direction
 */
export const getDirectionFromRichText = (data: unknown): "rtl" | "ltr" => {
  // Check for explicit direction in the data
  const explicitDirection = (data as RichTextData)?.root?.direction;
  if (explicitDirection) {
    return explicitDirection;
  }

  // Extract text content for analysis
  const textContent = extractTextFromRichText(data);
  return getTextDirection(textContent);
};

/**
 * Extracts plain text from rich text data structure for analysis
 * @param data - Rich text data structure
 * @returns Extracted plain text
 */
// Types for rich text children
interface RichTextChild {
  text?: string;
  children?: RichTextChild[];
}

interface RichTextData {
  root?: {
    children?: RichTextChild[];
    direction?: "ltr" | "rtl";
  };
}

export const extractTextFromRichText = (data: unknown): string => {
  try {
    const richTextData = data as RichTextData;
    if (!richTextData?.root?.children) return "";

    const extractFromChildren = (children: RichTextChild[]): string => {
      return children
        .map((child: RichTextChild) => {
          if (child.text) return child.text;
          if (child.children) return extractFromChildren(child.children);
          return "";
        })
        .join(" ");
    };

    return extractFromChildren(richTextData.root.children);
  } catch (error) {
    console.warn("Error extracting text from rich text data:", error);
    return "";
  }
};

/**
 * Gets inline styles for text direction
 * @param direction - The text direction
 * @returns CSS style object
 */
export const getDirectionStyles = (direction: "rtl" | "ltr") => ({
  direction,
  textAlign: direction === "rtl" ? ("right" as const) : ("left" as const),
});

/**
 * Determines if content should use RTL layout based on multiple factors
 * @param title - Content title
 * @param description - Content description
 * @param richTextData - Rich text content data
 * @returns boolean indicating if RTL layout should be used
 */
export const shouldUseRTLLayout = (
  title?: string,
  description?: string,
  richTextData?: unknown
): boolean => {
  // Check title
  if (title && containsRTL(title)) return true;

  // Check description
  if (description && containsRTL(description)) return true;

  // Check rich text content
  if (richTextData) {
    const direction = getDirectionFromRichText(richTextData);
    return direction === "rtl";
  }

  return false;
};
