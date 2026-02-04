/**
 * Minimal root layout used only to satisfy Next.js' requirement.
 *
 * All actual `<html>` / `<body>` structure is provided by the
 * per-root layouts:
 * - `app/(frontend)/layout.tsx` for the public site
 * - `app/(payload)/layout.tsx` for the Payload admin
 *
 * This prevents invalid nested `<html>` / `<body>` tags and the
 * associated hydration errors in the admin UI.
 */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
