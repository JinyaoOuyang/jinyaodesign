'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { getClayAsset } from '@/lib/clay'
import { ClayErrorBoundary } from '@/components/clay/ClayErrorBoundary'

const ClayHero = dynamic(
  () => import('@/components/clay/ClayHero').then((m) => m.ClayHero),
  { ssr: false }
)

type CaseStudyCoverProps = {
  slug: string
  coverImage: string
  title: string
}

export function CaseStudyCover({ slug, coverImage, title }: CaseStudyCoverProps) {
  const clay = getClayAsset(slug)
  const hasModel = clay !== null && clay.useAsCover !== false
  const [webglOk, setWebglOk] = useState(false)

  useEffect(() => {
    if (!hasModel) return
    try {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl2')
      setWebglOk(gl !== null)
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      setWebglOk(false)
    }
  }, [hasModel])

  return (
    <>
      {hasModel && webglOk && (
        <ClayErrorBoundary key={clay.glb} fallback={null}>
          <ClayHero slug={clay.slug} />
        </ClayErrorBoundary>
      )}
      <Image
        src={coverImage}
        alt={title}
        fill
        className="cs-cover-poster object-cover"
        preload
        sizes="(max-width: 1024px) calc(100vw - 48px), 976px"
      />
    </>
  )
}
