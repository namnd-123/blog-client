# Blog Client Design System Rules

These rules define the visual system for `blog-client`. The admin UI lives in a separate repo and must not shape this client experience.

## Product Direction

- The client is an editorial reading and authoring surface, not an admin dashboard.
- Public routes use reader-friendly names: `/blog`, `/topics`, `/tags`, `/series`, `/search`.
- Author tools use `/studio` and `/studio/articles` when they are added.
- The first screen should show useful blog content immediately. Do not build a marketing landing page for the reader experience.

## Palette

- Light mode uses true white or cool near-white backgrounds, charcoal text, subtle cool-gray surfaces, and restrained teal-blue accents.
- Dark mode uses graphite or deep navy surfaces, not pure black.
- Accent color must stay consistent across modes. Increase contrast in dark mode instead of changing hue.
- Avoid dominant purple gradients, beige/tan palettes, decorative blobs, and generic glow effects.
- Use semantic CSS variables in `src/app/globals.css`; do not hardcode repeated colors in feature components.

## Layout

- Use open editorial layouts, bands, lists, rails, and article columns before card grids.
- Cards are reserved for repeated article summaries, media previews, dialogs, and compact content groups.
- Do not nest cards inside cards.
- Keep card radius at `8px` or less unless a component primitive requires otherwise.
- Reading content should have a stable max width around `720px`.
- Article lists should support dense scanning: title, excerpt, author, date, reading time, tags, and optional cover.

## Typography

- Use deliberate type scales for headings, body, captions, labels, and controls.
- Body copy in article detail needs generous line height and comfortable paragraph spacing.
- Do not use negative letter spacing.
- Do not scale font size directly with viewport width.
- Keep visible text inside controls from wrapping awkwardly on mobile.

## Components

- Prefer existing `src/components/ui` primitives and shadcn-compatible variants.
- Use lucide icons for common actions: search, theme, share, bookmark, reaction, menu, close.
- Use icon buttons for compact actions and provide accessible labels.
- Use `Badge` or chip-like controls only for tags, filters, status, and selected metadata.
- Provide loading skeletons for article lists and post detail.
- Provide empty states for no search results, no bookmarks, and missing content.

## Dark Mode

- Every new component must be visually checked in both light and dark mode.
- Do not rely on opacity alone for contrast.
- Hover, focus, selected, disabled, and error states must be defined for both modes.
- Theme switching must not create hydration warnings or visible theme flash.

## Accessibility

- Every interactive icon-only control needs `aria-label`.
- Form fields must include labels and error descriptions.
- Maintain visible focus states.
- Article content must use semantic headings, lists, links, code blocks, and blockquotes.
- Images need meaningful `alt` text where content-bearing.

## Responsive Rules

- Mobile article pages prioritize reading: compact header, readable title, content first, actions accessible but not intrusive.
- Desktop article pages may include a table-of-contents rail when content has headings.
- Avoid horizontal overflow at `375px`, `768px`, and desktop widths.
- Use stable dimensions for cover images and article cards via aspect ratio.
