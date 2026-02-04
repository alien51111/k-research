import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors
        brand: {
          black: "var(--color-brand-black)",
          "dark-navy": "var(--color-brand-dark-navy)",
          "bright-blue": "var(--color-brand-bright-blue)",
          "light-sky-blue": "var(--color-brand-light-sky-blue)",
          cream: "var(--color-brand-cream)",
          coral: "var(--color-brand-coral)",
          "golden-yellow": "var(--color-brand-golden-yellow)",
        },

        // Primary Colors
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          active: "var(--color-primary-active)",
          light: "var(--color-primary-light)",
          dark: "var(--color-primary-dark)",
        },

        // Secondary Colors
        secondary: {
          DEFAULT: "var(--color-secondary)",
          hover: "var(--color-secondary-hover)",
          active: "var(--color-secondary-active)",
          light: "var(--color-secondary-light)",
          dark: "var(--color-secondary-dark)",
        },

        // Success Colors
        success: {
          DEFAULT: "var(--color-success)",
          light: "var(--color-success-light)",
          dark: "var(--color-success-dark)",
        },

        // Warning Colors
        warning: {
          DEFAULT: "var(--color-warning)",
          light: "var(--color-warning-light)",
          dark: "var(--color-warning-dark)",
        },

        // Error Colors
        error: {
          DEFAULT: "var(--color-error)",
          light: "var(--color-error-light)",
          dark: "var(--color-error-dark)",
        },

        // Info Colors
        info: {
          DEFAULT: "var(--color-info)",
          light: "var(--color-info-light)",
          dark: "var(--color-info-dark)",
        },

        // Neutral Colors
        neutral: {
          text: {
            primary: "var(--color-neutral-text-primary)",
            secondary: "var(--color-neutral-text-secondary)",
            tertiary: "var(--color-neutral-text-tertiary)",
            inverse: "var(--color-neutral-text-inverse)",
            muted: "var(--color-neutral-text-muted)",
          },
          background: {
            primary: "var(--color-neutral-background-primary)",
            secondary: "var(--color-neutral-background-secondary)",
            tertiary: "var(--color-neutral-background-tertiary)",
            inverse: "var(--color-neutral-background-inverse)",
            muted: "var(--color-neutral-background-muted)",
          },
          border: {
            primary: "var(--color-neutral-border-primary)",
            secondary: "var(--color-neutral-border-secondary)",
            focus: "var(--color-neutral-border-focus)",
            error: "var(--color-neutral-border-error)",
          },
        },

        // Surface Colors
        surface: {
          primary: "var(--color-surface-primary)",
          secondary: "var(--color-surface-secondary)",
          elevated: "var(--color-surface-elevated)",
          overlay: "var(--color-surface-overlay)",
        },

        // Interactive Colors
        interactive: {
          link: {
            DEFAULT: "var(--color-interactive-link)",
            hover: "var(--color-interactive-link-hover)",
            visited: "var(--color-interactive-link-visited)",
          },
        },

        // Button Colors
        button: {
          primary: {
            DEFAULT: "var(--color-button-primary)",
            hover: "var(--color-button-primary-hover)",
            active: "var(--color-button-primary-active)",
            disabled: "var(--color-button-primary-disabled)",
          },
          secondary: {
            DEFAULT: "var(--color-button-secondary)",
            hover: "var(--color-button-secondary-hover)",
            active: "var(--color-button-secondary-active)",
            disabled: "var(--color-button-secondary-disabled)",
          },
          danger: {
            DEFAULT: "var(--color-button-danger)",
            hover: "var(--color-button-danger-hover)",
            active: "var(--color-button-danger-active)",
            disabled: "var(--color-button-danger-disabled)",
          },
        },

        // Component Colors
        navbar: {
          background: "var(--color-navbar-background)",
          text: "var(--color-navbar-text)",
          "text-hover": "var(--color-navbar-text-hover)",
          border: "var(--color-navbar-border)",
        },

        footer: {
          background: "var(--color-footer-background)",
          text: "var(--color-footer-text)",
          "text-secondary": "var(--color-footer-text-secondary)",
          link: "var(--color-footer-link)",
          "link-hover": "var(--color-footer-link-hover)",
        },

        card: {
          background: "var(--color-card-background)",
          border: "var(--color-card-border)",
          shadow: "var(--color-card-shadow)",
          "hover-shadow": "var(--color-card-hover-shadow)",
        },

        // Form Colors
        form: {
          input: {
            background: "var(--color-form-input-background)",
            border: "var(--color-form-input-border)",
            "border-focus": "var(--color-form-input-border-focus)",
            "border-error": "var(--color-form-input-border-error)",
            text: "var(--color-form-input-text)",
            placeholder: "var(--color-form-input-placeholder)",
          },
          label: {
            text: "var(--color-form-label-text)",
            required: "var(--color-form-label-required)",
          },
        },

        // Status Colors
        status: {
          success: {
            background: "var(--color-status-success-background)",
            text: "var(--color-status-success-text)",
            border: "var(--color-status-success-border)",
          },
          warning: {
            background: "var(--color-status-warning-background)",
            text: "var(--color-status-warning-text)",
            border: "var(--color-status-warning-border)",
          },
          error: {
            background: "var(--color-status-error-background)",
            text: "var(--color-status-error-text)",
            border: "var(--color-status-error-border)",
          },
          info: {
            background: "var(--color-status-info-background)",
            text: "var(--color-status-info-text)",
            border: "var(--color-status-info-border)",
          },
        },

        // Typography Colors
        typography: {
          heading: {
            primary: "var(--color-typography-heading-primary)",
            secondary: "var(--color-typography-heading-secondary)",
            accent: "var(--color-typography-heading-accent)",
          },
          body: {
            primary: "var(--color-typography-body-primary)",
            secondary: "var(--color-typography-body-secondary)",
            muted: "var(--color-typography-body-muted)",
            inverse: "var(--color-typography-body-inverse)",
          },
          link: {
            DEFAULT: "var(--color-typography-link)",
            hover: "var(--color-typography-link-hover)",
            visited: "var(--color-typography-link-visited)",
          },
        },
      },
      fontFamily: {
        "kapita-bold": ["var(--font-kapita-bold)", "sans-serif"],
        "kapita-medium": ["var(--font-kapita-medium)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px var(--color-card-shadow)",
        "card-hover": "0 4px 6px var(--color-card-hover-shadow)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
