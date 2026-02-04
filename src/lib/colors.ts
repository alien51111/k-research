/**
 * Kapita Research Brand Color System
 *
 * This file defines the complete color palette and semantic color tokens
 * for the Kapita Research website. Colors are organized by purpose and
 * include proper TypeScript types for better developer experience.
 */

// ============================================================================
// BRAND COLORS - Core brand identity colors
// ============================================================================

export const brandColors = {
  // Primary brand colors
  black: "#1B1B1C",
  darkNavy: "#1A284A",
  brightBlue: "#2352FF",
  lightSkyBlue: "#79C8FF",
  cream: "#F4EEEE",
  coral: "#EC4136",
  goldenYellow: "#FAAD40",
} as const;

// ============================================================================
// SEMANTIC COLOR TOKENS - Colors organized by purpose
// ============================================================================

export const semanticColors = {
  // Primary actions and CTAs
  primary: {
    DEFAULT: brandColors.brightBlue,
    hover: "#1A3FE6", // Darker blue for hover states
    active: "#0F2BCC", // Even darker for active states
    light: brandColors.lightSkyBlue,
    dark: brandColors.darkNavy,
  },

  // Secondary actions and accents
  secondary: {
    DEFAULT: brandColors.coral,
    hover: "#D63A2F", // Darker coral for hover
    active: "#C03228", // Even darker for active
    light: "#F56B5C", // Lighter coral
    dark: "#B8352A", // Darker coral
  },

  // Success states
  success: {
    DEFAULT: "#10B981", // Green
    light: "#D1FAE5",
    dark: "#059669",
  },

  // Warning states
  warning: {
    DEFAULT: brandColors.goldenYellow,
    light: "#FEF3C7",
    dark: "#D97706",
  },

  // Error states
  error: {
    DEFAULT: brandColors.coral,
    light: "#FEE2E2",
    dark: "#B91C1C",
  },

  // Information states
  info: {
    DEFAULT: brandColors.lightSkyBlue,
    light: "#DBEAFE",
    dark: brandColors.brightBlue,
  },

  // Neutral colors for text, backgrounds, and borders
  neutral: {
    // Text colors
    text: {
      primary: brandColors.black,
      secondary: "#4B5563", // Gray-600
      tertiary: "#6B7280", // Gray-500
      inverse: "#FFFFFF",
      muted: "#9CA3AF", // Gray-400
    },

    // Background colors
    background: {
      primary: "#FFFFFF",
      secondary: brandColors.cream,
      tertiary: "#F9FAFB", // Gray-50
      inverse: brandColors.black,
      muted: "#F3F4F6", // Gray-100
    },

    // Border colors
    border: {
      primary: "#E5E7EB", // Gray-200
      secondary: "#D1D5DB", // Gray-300
      focus: brandColors.brightBlue,
      error: brandColors.coral,
    },
  },

  // Surface colors for cards, modals, etc.
  surface: {
    primary: "#FFFFFF",
    secondary: brandColors.cream,
    elevated: "#FFFFFF",
    overlay: "rgba(0, 0, 0, 0.5)",
  },

  // Interactive states
  interactive: {
    link: {
      DEFAULT: brandColors.brightBlue,
      hover: "#1A3FE6",
      visited: "#7C3AED", // Purple
    },
    button: {
      primary: {
        DEFAULT: brandColors.brightBlue,
        hover: "#1A3FE6",
        active: "#0F2BCC",
        disabled: "#9CA3AF",
      },
      secondary: {
        DEFAULT: "transparent",
        hover: brandColors.cream,
        active: "#E5E7EB",
        disabled: "#F3F4F6",
      },
      danger: {
        DEFAULT: brandColors.coral,
        hover: "#D63A2F",
        active: "#C03228",
        disabled: "#FCA5A5",
      },
    },
  },
} as const;

// ============================================================================
// COMPONENT-SPECIFIC COLOR TOKENS
// ============================================================================

export const componentColors = {
  // Navigation
  navbar: {
    background: "#FFFFFF",
    text: brandColors.black,
    textHover: brandColors.brightBlue,
    border: "#E5E7EB",
  },

  // Footer
  footer: {
    background: brandColors.darkNavy,
    text: "#FFFFFF",
    textSecondary: brandColors.lightSkyBlue,
    link: brandColors.lightSkyBlue,
    linkHover: "#FFFFFF",
  },

  // Cards
  card: {
    background: "#FFFFFF",
    border: "#E5E7EB",
    shadow: "rgba(0, 0, 0, 0.1)",
    hoverShadow: "rgba(0, 0, 0, 0.15)",
  },

  // Forms
  form: {
    input: {
      background: "#FFFFFF",
      border: "#D1D5DB",
      borderFocus: brandColors.brightBlue,
      borderError: brandColors.coral,
      text: brandColors.black,
      placeholder: "#9CA3AF",
    },
    label: {
      text: brandColors.black,
      required: brandColors.coral,
    },
  },

  // Buttons
  button: {
    primary: {
      background: brandColors.brightBlue,
      backgroundHover: "#1A3FE6",
      backgroundActive: "#0F2BCC",
      backgroundDisabled: "#9CA3AF",
      text: "#FFFFFF",
      textDisabled: "#6B7280",
    },
    secondary: {
      background: "transparent",
      backgroundHover: brandColors.cream,
      backgroundActive: "#E5E7EB",
      backgroundDisabled: "#F3F4F6",
      text: brandColors.black,
      textHover: brandColors.brightBlue,
      textDisabled: "#9CA3AF",
      border: "#D1D5DB",
      borderHover: brandColors.brightBlue,
    },
    danger: {
      background: brandColors.coral,
      backgroundHover: "#D63A2F",
      backgroundActive: "#C03228",
      backgroundDisabled: "#FCA5A5",
      text: "#FFFFFF",
      textDisabled: "#6B7280",
    },
  },

  // Status indicators
  status: {
    success: {
      background: "#D1FAE5",
      text: "#065F46",
      border: "#10B981",
    },
    warning: {
      background: "#FEF3C7",
      text: "#92400E",
      border: brandColors.goldenYellow,
    },
    error: {
      background: "#FEE2E2",
      text: "#991B1B",
      border: brandColors.coral,
    },
    info: {
      background: "#DBEAFE",
      text: "#1E40AF",
      border: brandColors.brightBlue,
    },
  },
} as const;

// ============================================================================
// TYPOGRAPHY COLORS
// ============================================================================

export const typographyColors = {
  heading: {
    primary: brandColors.black,
    secondary: brandColors.darkNavy,
    accent: brandColors.brightBlue,
  },
  body: {
    primary: brandColors.black,
    secondary: "#4B5563",
    muted: "#6B7280",
    inverse: "#FFFFFF",
  },
  link: {
    DEFAULT: brandColors.brightBlue,
    hover: "#1A3FE6",
    visited: "#7C3AED",
  },
} as const;

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Get color with opacity
 * @param color - Hex color string
 * @param opacity - Opacity value (0-1)
 * @returns RGBA color string
 */
export function withOpacity(color: string, opacity: number): string {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

/**
 * Get CSS custom property for a color
 * @param colorPath - Dot notation path to color (e.g., 'primary.DEFAULT')
 * @returns CSS custom property string
 */
export function getColorVar(colorPath: string): string {
  return `var(--color-${colorPath.replace(".", "-")})`;
}

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export type BrandColor = keyof typeof brandColors;
export type SemanticColor = keyof typeof semanticColors;
export type ComponentColor = keyof typeof componentColors;
export type TypographyColor = keyof typeof typographyColors;

// ============================================================================
// EXPORT ALL COLORS
// ============================================================================

export const colors = {
  brand: brandColors,
  semantic: semanticColors,
  component: componentColors,
  typography: typographyColors,
} as const;

export default colors;
