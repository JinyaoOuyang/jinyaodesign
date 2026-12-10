'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { classifyLink } from '@/lib/analytics'
import { initializeAnalytics, track } from '@/public/portfolio-analytics.mjs'

export function Analytics() {
  const pathname = usePathname()
  const previousPathname = useRef<string>(undefined)

  useEffect(() => {
    initializeAnalytics()

    const click = (event: MouseEvent) => {
      if (event.type === 'auxclick' && event.button !== 1) return
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!(target instanceof HTMLAnchorElement)) return
      if (target.pathname === window.location.pathname && target.hash) return
      const result = classifyLink(target.href, window.location.origin)
      if (!result) return
      const region = target.closest('[data-analytics-location]')?.getAttribute('data-analytics-location')
      const location = region || (target.closest('header') ? 'header' : target.closest('footer') ? 'footer' : 'content')
      track(result.name, { ...result.params, page_path: window.location.pathname, location })
    }
    document.addEventListener('click', click, true)
    document.addEventListener('auxclick', click, true)
    return () => {
      document.removeEventListener('click', click, true)
      document.removeEventListener('auxclick', click, true)
    }
  }, [])

  useEffect(() => {
    if (pathname === previousPathname.current) return
    previousPathname.current = pathname

    const projectSlug = document.querySelector<HTMLElement>('[data-case-study]')?.dataset.caseStudy
    if (projectSlug) track('case_study_view', { project_slug: projectSlug, page_path: pathname })
  }, [pathname])

  return null
}
