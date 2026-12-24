import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS classes safely, resolving style conflicts.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Returns responsive srcSet for local recipe WebP images (192w thumbnail + 360w full).
 */
export function getRecipeImageSrcSet(src) {
  if (!src || !src.startsWith('/images/recipes/') || !src.endsWith('.webp')) {
    return undefined
  }
  const small = src.replace(/\.webp$/, '-192.webp')
  return `${small} 192w, ${src} 360w`
}
