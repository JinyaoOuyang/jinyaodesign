import type { Metadata } from 'next'
import { siteConfig } from './config'

export const siteOpenGraph = {
  type: 'website',
  locale: 'en_US',
  url: siteConfig.url,
  title: siteConfig.title,
  description: siteConfig.description,
  siteName: siteConfig.name,
  images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: siteConfig.title }],
} satisfies Metadata['openGraph']

export function pageOpenGraph(url: string, title: string, description: string) {
  return { ...siteOpenGraph, url, title: `${title} | ${siteConfig.name}`, description }
}
