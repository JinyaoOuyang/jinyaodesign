import { MDXRemote } from 'next-mdx-remote/rsc'
import { getImageProps } from 'next/image'
import type { ComponentProps } from 'react'
import { Figure } from './mdx/Figure'
import { VideoFigure } from './mdx/VideoFigure'
import { ExhibitionFlow, ExhibitionGestures } from './mdx/ExhibitionFlow'
import { TwoColumn, Column } from './mdx/TwoColumn'
import { Callout } from './mdx/Callout'
import { Decision } from './mdx/Decision'
import { Divider } from './mdx/Divider'
import { Stats } from './mdx/Stats'
import { WorkflowFlow } from './mdx/WorkflowFlow'
import { slugify, type TocHeading } from '@/lib/toc'

function childrenToString(children: React.ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children)
  }
  if (Array.isArray(children)) return children.map(childrenToString).join('')
  if (
    children &&
    typeof children === 'object' &&
    'props' in (children as any) &&
    (children as any).props?.children
  ) {
    return childrenToString((children as any).props.children)
  }
  return ''
}

const pad = (n: number) => String(n).padStart(2, '0')

function ArticleImage({ src, alt = '', ...attributes }: ComponentProps<'img'>) {
  if (typeof src !== 'string' || !src.startsWith('https://cdn-images-1.medium.com/')) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...attributes} src={src} alt={alt} />
  }

  // Imported Markdown has no dimensions. Use Next's responsive URLs and let
  // the native image keep its intrinsic aspect ratio in the article flow.
  const { props } = getImageProps({
    src,
    alt,
    fill: true,
    sizes: '(max-width: 768px) calc(100vw - 48px), 720px',
  })
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...attributes} src={props.src} srcSet={props.srcSet} sizes={props.sizes} alt={alt} />
}

function makeComponents(headings: TocHeading[]) {
  const bySlug = new Map(headings.map((h) => [h.slug, h]))
  return {
    img: ArticleImage,
    Figure,
    VideoFigure,
    ExhibitionFlow,
    ExhibitionGestures,
    TwoColumn,
    Column,
    Callout,
    Decision,
    Divider,
    Stats,
    WorkflowFlow,
    h2: ({ children, ...props }: any) => {
      const text = childrenToString(children)
      const slug = slugify(text)
      const item = bySlug.get(slug)
      return (
        <>
          {item && (
            <div className="section-eyebrow">
              {pad(item.index)} — {text.toUpperCase()}
            </div>
          )}
          <h2 id={slug} {...props}>
            {children}
          </h2>
        </>
      )
    },
  }
}

interface MDXContentProps {
  source: string
  headings?: TocHeading[]
}

export function MDXContent({ source, headings = [] }: MDXContentProps) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      <MDXRemote source={source} components={makeComponents(headings)} options={{ blockJS: true, blockDangerousJS: true }} />
    </div>
  )
}
