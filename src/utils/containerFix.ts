/**
 * Container Fix Utilities
 * Provides improved responsive container classes and helpers
 */

export const CONTAINER_CLASSES = {
  // Original problematic pattern
  ORIGINAL: "container mx-auto px-4",

  // Enhanced responsive container
  ENHANCED: "container-enhanced mx-auto",

  // Fully responsive container
  RESPONSIVE: "container-responsive mx-auto",

  // Just responsive padding for existing containers
  RESPONSIVE_PADDING: "px-responsive",
} as const;

/**
 * Get responsive container classes based on context
 */
export const getContainerClasses = (
  variant: "enhanced" | "responsive" | "padding-only" = "enhanced"
) => {
  switch (variant) {
    case "enhanced":
      return CONTAINER_CLASSES.ENHANCED;
    case "responsive":
      return CONTAINER_CLASSES.RESPONSIVE;
    case "padding-only":
      return `container mx-auto ${CONTAINER_CLASSES.RESPONSIVE_PADDING}`;
    default:
      return CONTAINER_CLASSES.ENHANCED;
  }
};

/**
 * Responsive padding classes for different screen sizes
 */
export const RESPONSIVE_PADDING = {
  mobile: "px-4", // 16px
  sm: "sm:px-6", // 24px
  md: "md:px-8", // 32px
  lg: "lg:px-10", // 40px
  xl: "xl:px-12", // 48px
  "2xl": "2xl:px-16", // 64px
} as const;

/**
 * Get combined responsive padding classes
 */
export const getResponsivePadding = () => {
  return Object.values(RESPONSIVE_PADDING).join(" ");
};

/**
 * Alternative container pattern with manual responsive padding
 */
export const getManualResponsiveContainer = () => {
  return `container mx-auto ${getResponsivePadding()}`;
};
