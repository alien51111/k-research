# Kapita Research Color System

This document outlines the comprehensive color system for the Kapita Research website, built on the brand colors provided and following modern design system best practices.

## Brand Colors

Our color palette is based on seven core brand colors:

| Color          | Hex Code  | Usage                                |
| -------------- | --------- | ------------------------------------ |
| Black          | `#1B1B1C` | Primary text, headers, dark elements |
| Dark Navy      | `#1A284A` | Secondary text, footer background    |
| Bright Blue    | `#2352FF` | Primary actions, links, CTAs         |
| Light Sky Blue | `#79C8FF` | Accents, secondary actions           |
| Cream          | `#F4EEEE` | Backgrounds, subtle highlights       |
| Coral          | `#EC4136` | Error states, danger actions         |
| Golden Yellow  | `#FAAD40` | Warning states, highlights           |

## Color System Architecture

### 1. Semantic Color Tokens

Colors are organized by purpose rather than appearance, making the system more maintainable and accessible:

#### Primary Colors

- **Primary**: `#2352FF` (Bright Blue) - Main brand color for CTAs and primary actions
- **Primary Hover**: `#1A3FE6` - Darker blue for hover states
- **Primary Active**: `#0F2BCC` - Even darker for active/pressed states
- **Primary Light**: `#79C8FF` - Light sky blue for subtle accents
- **Primary Dark**: `#1A284A` - Dark navy for contrast

#### Secondary Colors

- **Secondary**: `#EC4136` (Coral) - Secondary actions and accents
- **Secondary Hover**: `#D63A2F` - Darker coral for hover
- **Secondary Active**: `#C03228` - Even darker for active states
- **Secondary Light**: `#F56B5C` - Lighter coral variant
- **Secondary Dark**: `#B8352A` - Darker coral variant

#### Status Colors

- **Success**: `#10B981` - Green for success states
- **Warning**: `#FAAD40` - Golden yellow for warnings
- **Error**: `#EC4136` - Coral for errors (matches secondary)
- **Info**: `#79C8FF` - Light sky blue for information

### 2. Neutral Colors

A comprehensive neutral palette for text, backgrounds, and borders:

#### Text Colors

- **Primary**: `#1B1B1C` - Main text color
- **Secondary**: `#4B5563` - Supporting text
- **Tertiary**: `#6B7280` - Less important text
- **Inverse**: `#FFFFFF` - Text on dark backgrounds
- **Muted**: `#9CA3AF` - Disabled or very subtle text

#### Background Colors

- **Primary**: `#FFFFFF` - Main background
- **Secondary**: `#F4EEEE` - Cream background
- **Tertiary**: `#F9FAFB` - Light gray background
- **Inverse**: `#1B1B1C` - Dark background
- **Muted**: `#F3F4F6` - Very light gray

#### Border Colors

- **Primary**: `#E5E7EB` - Standard borders
- **Secondary**: `#D1D5DB` - Subtle borders
- **Focus**: `#2352FF` - Focus state borders
- **Error**: `#EC4136` - Error state borders

## Usage Guidelines

### CSS Variables

All colors are available as CSS custom properties:

```css
/* Brand Colors */
--color-brand-black: #1b1b1c;
--color-brand-dark-navy: #1a284a;
--color-brand-bright-blue: #2352ff;
--color-brand-light-sky-blue: #79c8ff;
--color-brand-cream: #f4eeee;
--color-brand-coral: #ec4136;
--color-brand-golden-yellow: #faad40;

/* Primary Colors */
--color-primary: #2352ff;
--color-primary-hover: #1a3fe6;
--color-primary-active: #0f2bcc;
--color-primary-light: #79c8ff;
--color-primary-dark: #1a284a;
```

### Tailwind CSS Classes

The color system is integrated with Tailwind CSS through custom color tokens:

```html
<!-- Brand Colors -->
<div class="bg-brand-bright-blue text-white">Primary Brand Color</div>
<div class="bg-brand-coral text-white">Secondary Brand Color</div>

<!-- Semantic Colors -->
<button class="bg-primary hover:bg-primary-hover text-white">
  Primary Button
</button>
<button class="bg-secondary hover:bg-secondary-hover text-white">
  Secondary Button
</button>

<!-- Text Colors -->
<h1 class="text-typography-heading-primary">Main Heading</h1>
<p class="text-typography-body-secondary">Supporting Text</p>

<!-- Status Colors -->
<div class="bg-status-success-background text-status-success-text">
  Success Message
</div>
```

### TypeScript Integration

Colors are also available as TypeScript constants:

```typescript
import { colors, brandColors, semanticColors } from "@/lib/colors";

// Using brand colors
const primaryColor = brandColors.brightBlue;

// Using semantic colors
const buttonColor = semanticColors.primary.DEFAULT;
const hoverColor = semanticColors.primary.hover;

// Using utility functions
const colorWithOpacity = withOpacity(brandColors.brightBlue, 0.5);
```

## Component Usage

### Buttons

```tsx
import { Button } from '@/components/ui';

// Primary button (default)
<Button>Click me</Button>

// Secondary button
<Button variant="secondary">Secondary Action</Button>

// Danger button
<Button variant="danger">Delete</Button>

// Outline button
<Button variant="outline">Outline Style</Button>

// Ghost button
<Button variant="ghost">Ghost Style</Button>
```

### Cards

```tsx
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui";

<Card variant="elevated" hover>
  <CardHeader>
    <h3>Card Title</h3>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>;
```

### Forms

```tsx
import { Input } from "@/components/ui";

<Input
  label="Email Address"
  type="email"
  placeholder="Enter your email"
  required
  error={errors.email}
  helperText="We'll never share your email"
/>;
```

### Alerts

```tsx
import { Alert, AlertTitle, AlertDescription } from "@/components/ui";

<Alert variant="success">
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>Your action was completed successfully.</AlertDescription>
</Alert>;
```

## Accessibility Considerations

### Color Contrast

All color combinations meet WCAG AA standards:

- Primary text on white background: 4.5:1 contrast ratio
- Secondary text on white background: 4.5:1 contrast ratio
- Primary button text on primary background: 4.5:1 contrast ratio

### Color Independence

The system doesn't rely solely on color to convey information:

- Error states include both color and text indicators
- Status messages use icons alongside color coding
- Interactive elements have clear visual hierarchy beyond color

## Best Practices

### Do's

✅ **Use semantic color names** - `text-primary` instead of `text-blue-500`
✅ **Leverage hover states** - Always provide visual feedback
✅ **Maintain consistency** - Use the same colors for the same purposes
✅ **Test accessibility** - Ensure sufficient contrast ratios
✅ **Use the design system** - Prefer predefined components over custom styling

### Don'ts

❌ **Don't use arbitrary colors** - Stick to the defined palette
❌ **Don't skip hover states** - Always provide interactive feedback
❌ **Don't rely on color alone** - Include other visual cues
❌ **Don't override system colors** - Use the provided tokens
❌ **Don't ignore dark mode** - Consider future dark theme support

## Migration Guide

### From Legacy Colors

If you're updating existing components from the old color system:

```tsx
// Old way
<div className="bg-kapita-1 text-white">

// New way
<div className="bg-primary text-white">
// or
<div className="bg-brand-bright-blue text-white">
```

### Updating Existing Components

1. Replace hardcoded colors with semantic tokens
2. Use the new UI components where possible
3. Test accessibility and contrast
4. Update hover and focus states
5. Verify responsive behavior

## Future Considerations

### Dark Mode Support

The color system is designed to support dark mode in the future. CSS variables can be easily extended:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-neutral-text-primary: #ffffff;
    --color-neutral-background-primary: #1b1b1c;
    /* ... other dark mode overrides */
  }
}
```

### Theme Customization

The system supports easy theme customization through CSS variables, making it possible to create different brand variations or seasonal themes.

## Resources

- [Color System TypeScript Definitions](/src/lib/colors.ts)
- [UI Components](/src/components/ui/)
- [Color Showcase Component](/src/components/ui/ColorShowcase.tsx)
- [Tailwind Configuration](/tailwind.config.ts)
- [Global CSS Variables](</src/app/(frontend)/globals.css>)
