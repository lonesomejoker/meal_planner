/**
 * Responsive typography constants across mobile (base), tablet (sm/md),
 * and desktop (lg+) viewports. Keeps font sizes, weights, leading, and
 * tracking consistent across every section.
 */
export const TYPOGRAPHY = {
  /** Hero / page-level display heading (h1) */
  heroTitle:
    'font-display text-2xl leading-[1.18] font-bold tracking-[-0.025em] sm:text-[1.75rem] sm:leading-[1.15] lg:text-[2rem] lg:leading-[1.12] lg:tracking-[-0.03em]',

  /** Hero / page-level lead body copy */
  heroSubtitle:
    'font-sans text-xs leading-[1.6] font-normal tracking-[0.005em] sm:text-sm sm:leading-[1.6] lg:text-[0.9375rem] lg:leading-[1.6]',

  /** Uppercase overline / section label (h6) */
  eyebrow:
    'font-sans text-[10px] leading-[1.4] font-semibold uppercase tracking-[0.1em] sm:text-[11px] lg:text-xs',

  /** Unified main heading shared by every page section (Recipes, Week plan, Shopping List) */
  sectionTitle:
    'font-display text-xl leading-[1.2] font-bold tracking-[-0.02em] text-[#232523] sm:text-2xl sm:leading-[1.2] lg:text-[1.625rem] lg:leading-[1.18] lg:tracking-[-0.025em]',

  /** Secondary inline metadata paired with a section title (e.g., week date range) */
  sectionMeta:
    'font-display text-sm leading-[1.3] font-semibold tracking-[-0.01em] text-[#4A6E6D] sm:text-base lg:text-[1.0625rem]',

  /** Sub-panel and empty-state heading (Filter sidebar, drawer header, empty states) */
  panelTitle:
    'font-display text-base leading-[1.3] font-semibold tracking-[-0.015em] text-[#232523] sm:text-lg lg:text-[1.125rem]',

  /** Card-level title (RecipeCard, Footer brand) */
  cardTitle:
    'font-display text-sm leading-[1.25] font-semibold tracking-[-0.01em] text-[#232523] sm:text-[0.9375rem] lg:text-base',

  /** Standard body text across all screens */
  body:
    'font-sans text-xs leading-[1.55] font-normal tracking-normal text-[#2D2F2D] sm:text-sm sm:leading-[1.6] lg:text-[0.9375rem]',

  /** Muted / secondary body text */
  bodyMuted:
    'font-sans text-xs leading-[1.55] font-normal tracking-normal text-[#6B6A64] sm:text-sm sm:leading-[1.6]',

  /** Small metadata, counts, and helper labels */
  caption:
    'font-sans text-[11px] leading-[1.45] font-medium tracking-[0.01em] text-[#6B6A64] sm:text-xs',
}
