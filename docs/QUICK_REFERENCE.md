# Kapita Research Color System - Quick Reference

## 🎨 Brand Colors

| Class                     | Color          | Hex       | Usage                      |
| ------------------------- | -------------- | --------- | -------------------------- |
| `bg-brand-black`          | Black          | `#1B1B1C` | Headers, primary text      |
| `bg-brand-dark-navy`      | Dark Navy      | `#1A284A` | Footer, secondary text     |
| `bg-brand-bright-blue`    | Bright Blue    | `#2352FF` | Primary actions, CTAs      |
| `bg-brand-light-sky-blue` | Light Sky Blue | `#79C8FF` | Accents, secondary actions |
| `bg-brand-cream`          | Cream          | `#F4EEEE` | Backgrounds, highlights    |
| `bg-brand-coral`          | Coral          | `#EC4136` | Errors, danger actions     |
| `bg-brand-golden-yellow`  | Golden Yellow  | `#FAAD40` | Warnings, highlights       |

## 🔘 Buttons

```tsx
// Primary button (default)
<Button>Click me</Button>

// All button variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Danger</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Button sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>

// Button states
<Button loading>Loading</Button>
<Button disabled>Disabled</Button>
<Button fullWidth>Full Width</Button>
```

## 📄 Cards

```tsx
// Basic card
<Card>
  <CardHeader>
    <h3>Card Title</h3>
  </CardHeader>
  <CardContent>
    <p>Card content</p>
  </CardContent>
</Card>

// Card variants
<Card variant="default">Default</Card>
<Card variant="elevated">Elevated</Card>
<Card variant="outlined">Outlined</Card>
<Card variant="filled">Filled</Card>
<Card hover>Hoverable</Card>
```

## 📝 Forms

```tsx
// Basic input
<Input label="Email" type="email" placeholder="Enter email" />

// Input with validation
<Input
  label="Password"
  type="password"
  required
  error={errors.password}
  helperText="Must be at least 8 characters"
/>

// Full width input
<Input label="Full Name" fullWidth />
```

## 🚨 Alerts

```tsx
// Success alert
<Alert variant="success">
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>Action completed successfully.</AlertDescription>
</Alert>

// All alert variants
<Alert variant="success">Success</Alert>
<Alert variant="warning">Warning</Alert>
<Alert variant="error">Error</Alert>
<Alert variant="info">Info</Alert>

// Dismissible alert
<Alert variant="info" dismissible onDismiss={handleDismiss}>
  <AlertTitle>Info</AlertTitle>
  <AlertDescription>This alert can be dismissed.</AlertDescription>
</Alert>
```

## 📝 Typography

```tsx
// Headings
<h1 className="text-typography-heading-primary">Primary Heading</h1>
<h2 className="text-typography-heading-secondary">Secondary Heading</h2>
<h3 className="text-typography-heading-accent">Accent Heading</h3>

// Body text
<p className="text-typography-body-primary">Primary text</p>
<p className="text-typography-body-secondary">Secondary text</p>
<p className="text-typography-body-muted">Muted text</p>

// Links
<a className="text-typography-link hover:text-typography-link-hover">
  Link with hover
</a>
```

## 🎯 Semantic Colors

### Primary Colors

```tsx
<div className="bg-primary text-white">Primary</div>
<div className="bg-primary-hover text-white">Primary Hover</div>
<div className="bg-primary-light text-primary-dark">Primary Light</div>
```

### Secondary Colors

```tsx
<div className="bg-secondary text-white">Secondary</div>
<div className="bg-secondary-hover text-white">Secondary Hover</div>
<div className="bg-secondary-light text-secondary-dark">Secondary Light</div>
```

### Status Colors

```tsx
<div className="bg-status-success-background text-status-success-text">
  Success
</div>
<div className="bg-status-warning-background text-status-warning-text">
  Warning
</div>
<div className="bg-status-error-background text-status-error-text">
  Error
</div>
<div className="bg-status-info-background text-status-info-text">
  Info
</div>
```

## 🎨 Background Colors

```tsx
// Neutral backgrounds
<div className="bg-neutral-background-primary">Primary Background</div>
<div className="bg-neutral-background-secondary">Secondary Background</div>
<div className="bg-neutral-background-tertiary">Tertiary Background</div>

// Surface colors
<div className="bg-surface-primary">Primary Surface</div>
<div className="bg-surface-secondary">Secondary Surface</div>
<div className="bg-surface-elevated">Elevated Surface</div>
```

## 🔗 Interactive Elements

```tsx
// Links
<a className="text-interactive-link hover:text-interactive-link-hover">
  Interactive Link
</a>

// Buttons with hover states
<button className="bg-primary hover:bg-primary-hover text-white">
  Hover Button
</button>
```

## 📱 Component Colors

```tsx
// Navbar
<nav className="bg-navbar-background text-navbar-text border-navbar-border">
  <a className="text-navbar-text hover:text-navbar-text-hover">Link</a>
</nav>

// Footer
<footer className="bg-footer-background text-footer-text">
  <a className="text-footer-link hover:text-footer-link-hover">Footer Link</a>
</footer>

// Cards
<div className="bg-card-background border-card-border shadow-card">
  Card Content
</div>
```

## 🎯 Best Practices

### ✅ Do

- Use semantic color names (`text-primary` not `text-blue-500`)
- Always include hover states for interactive elements
- Use the predefined UI components when possible
- Test color contrast for accessibility

### ❌ Don't

- Use arbitrary colors outside the system
- Skip hover/focus states
- Rely on color alone to convey information
- Override system colors without good reason

## 🔧 CSS Variables

All colors are available as CSS custom properties:

```css
.my-custom-component {
  background-color: var(--color-primary);
  color: var(--color-neutral-text-inverse);
  border: 1px solid var(--color-neutral-border-primary);
}
```

## 📚 TypeScript

```typescript
import { colors, brandColors, semanticColors } from "@/lib/colors";

// Using brand colors
const primaryColor = brandColors.brightBlue;

// Using semantic colors
const buttonColor = semanticColors.primary.DEFAULT;

// Using utility functions
const colorWithOpacity = withOpacity(brandColors.brightBlue, 0.5);
```

## 🎨 Live Demo

Visit `/design-system` to see all colors and components in action!

---

**Need help?** Check the full [Color System Documentation](./COLOR_SYSTEM.md) for detailed guidelines and examples.
