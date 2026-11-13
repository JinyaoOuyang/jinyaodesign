export type ClaySlug =
  | 'isleo'
  | 'tian-he-yi-pin'
  | 'trail'
  | 'listing-image-pipeline'
  | 'tesla-charging'
  | 'e-commerce-content-system'

export type ClayAsset = {
  slug: ClaySlug
  glb: string
  /** Uniform scale after centering — tuned per export bbox. */
  scale: number
  /** Y of the soft contact shadow plane (≈ model bottom after centering). */
  shadowY: number
  /** Matching Blender still for browsers without WebGL. */
  still?: string
  /** Documentary case-study covers can keep their actual installation photo. */
  useAsCover?: boolean
}

/** Bump when GLBs are re-exported so cached assets refresh. */
const CLAY_V = '?v=13'

/** GLB map for homepage Selected Work dioramas (plinth-free, pastel). */
export const clayBySlug: Record<string, ClayAsset> = {
  isleo: { slug: 'isleo', glb: `/work/clay/isleo.glb${CLAY_V}`, scale: 0.84, shadowY: -0.44 },
  'tian-he-yi-pin': {
    slug: 'tian-he-yi-pin', glb: '/work/clay/showroom.glb?v=1',
    scale: 1.12, shadowY: -0.51,
    still: '/work/clay/stills/showroom.webp', useAsCover: false,
  },
  trail: { slug: 'trail', glb: '/work/clay/trail.glb?v=14', scale: 1.55, shadowY: -0.5, still: '/work/clay/stills/trail.webp' },
  'e-commerce-content-system': {
    slug: 'e-commerce-content-system',
    glb: '/work/clay/storefront.glb?v=2',
    scale: 1.0,
    shadowY: -0.5,
    still: '/work/clay/stills/storefront.webp',
  },
  'listing-image-pipeline': {
    slug: 'listing-image-pipeline',
    glb: `/work/clay/listing-pipeline.glb${CLAY_V}`,
    scale: 0.98,
    shadowY: -0.48,
  },
  'tesla-charging': {
    slug: 'tesla-charging',
    glb: `/work/clay/tesla-charging.glb${CLAY_V}`,
    scale: 0.92,
    shadowY: -0.62,
  },
}

export function getClayAsset(slug: string): ClayAsset | null {
  return clayBySlug[slug] ?? null
}
