import React from "react";
import { Card, CardContent, CardHeader } from "./Card";
import Button from "./Button";
import { Alert, AlertTitle, AlertDescription } from "./Alert";
import Input from "./Input";

/**
 * ColorShowcase Component
 *
 * This component demonstrates all the available colors and UI components
 * in the Kapita Research design system. Use this for reference and testing.
 */
const ColorShowcase: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-neutral-background-primary">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-typography-heading-primary mb-8">
          Kapita Research Design System
        </h1>

        {/* Brand Colors */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-typography-heading-primary">
              Brand Colors
            </h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-black rounded-lg"></div>
                <p className="text-sm font-medium">Black</p>
                <p className="text-xs text-neutral-text-muted">#1B1B1C</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-dark-navy rounded-lg"></div>
                <p className="text-sm font-medium">Dark Navy</p>
                <p className="text-xs text-neutral-text-muted">#1A284A</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-bright-blue rounded-lg"></div>
                <p className="text-sm font-medium">Bright Blue</p>
                <p className="text-xs text-neutral-text-muted">#2352FF</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-light-sky-blue rounded-lg"></div>
                <p className="text-sm font-medium">Light Sky Blue</p>
                <p className="text-xs text-neutral-text-muted">#79C8FF</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-cream rounded-lg"></div>
                <p className="text-sm font-medium">Cream</p>
                <p className="text-xs text-neutral-text-muted">#F4EEEE</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-coral rounded-lg"></div>
                <p className="text-sm font-medium">Coral</p>
                <p className="text-xs text-neutral-text-muted">#EC4136</p>
              </div>
              <div className="space-y-2">
                <div className="w-full h-16 bg-brand-golden-yellow rounded-lg"></div>
                <p className="text-sm font-medium">Golden Yellow</p>
                <p className="text-xs text-neutral-text-muted">#FAAD40</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Buttons */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-typography-heading-primary">
              Buttons
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Button Variants</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="danger">Danger</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-4">Button Sizes</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button size="xl">Extra Large</Button>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-4">Button States</h3>
                <div className="flex flex-wrap gap-4">
                  <Button>Normal</Button>
                  <Button loading>Loading</Button>
                  <Button disabled>Disabled</Button>
                  <Button fullWidth>Full Width</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-typography-heading-primary">
              Alerts
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert variant="success">
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Your action was completed successfully.
                </AlertDescription>
              </Alert>
              <Alert variant="warning">
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  Please review your input before proceeding.
                </AlertDescription>
              </Alert>
              <Alert variant="error">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  Something went wrong. Please try again.
                </AlertDescription>
              </Alert>
              <Alert variant="info">
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>
                  {`Here's some helpful information for you.`}
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Forms */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-typography-heading-primary">
              Form Elements
            </h2>
          </CardHeader>
          <CardContent>
            <div className="max-w-md space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter your phone number"
                helperText="We'll never share your phone number"
              />
              <Input
                label="Error Field"
                placeholder="This field has an error"
                error="This field is required"
              />
            </div>
          </CardContent>
        </Card>

        {/* Typography */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-typography-heading-primary">
              Typography
            </h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h1 className="text-4xl font-bold text-typography-heading-primary">
                  Heading 1 - Primary
                </h1>
                <h2 className="text-3xl font-semibold text-typography-heading-secondary">
                  Heading 2 - Secondary
                </h2>
                <h3 className="text-2xl font-medium text-typography-heading-accent">
                  Heading 3 - Accent
                </h3>
              </div>
              <div className="space-y-2">
                <p className="text-lg text-typography-body-primary">
                  Body text - Primary color for main content
                </p>
                <p className="text-base text-typography-body-secondary">
                  Body text - Secondary color for supporting content
                </p>
                <p className="text-sm text-typography-body-muted">
                  Body text - Muted color for less important content
                </p>
                <a
                  href="#"
                  className="text-typography-link hover:text-typography-link-hover"
                >
                  Link text with hover state
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-typography-heading-primary">
              Cards
            </h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card variant="default">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Default Card</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-typography-body-secondary">
                    This is a default card with standard styling.
                  </p>
                </CardContent>
              </Card>
              <Card variant="elevated">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Elevated Card</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-typography-body-secondary">
                    This card has elevated shadow for emphasis.
                  </p>
                </CardContent>
              </Card>
              <Card variant="outlined" hover>
                <CardHeader>
                  <h3 className="text-lg font-semibold">Hoverable Card</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-typography-body-secondary">
                    This card has hover effects and is clickable.
                  </p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ColorShowcase;
