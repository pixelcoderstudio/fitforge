/**
 * FitForge Brand Design Tokens (Template 32)
 *
 * These tokens mirror the Tailwind CSS v4 `@theme` variables in `src/index.css`
 * and are useful if you want to reference brand colors or fonts from JavaScript/TypeScript
 * (e.g. inside inline styles, SVGs, or custom components).
 */
export const brandColors = {
  obsidian: "#101112", // Deep Obsidian — primary dark background
  graphite: "#1B1D1F", // Graphite — elevated cards & surfaces
  lime: "#C6FF3D",     // Electric Lime — primary accent & active states
  white: "#FFFFFF",    // Pure White — primary text on dark
  fog: "#A5A7A8",      // Soft Grey — secondary body text on dark
  bone: "#F4F5F1",     // Light Background — editorial light sections
} as const;

export const brandFonts = {
  heading: '"Space Grotesk", ui-sans-serif, system-ui, sans-serif',
  body: '"Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
} as const;
