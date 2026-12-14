import Image from 'next/image'

interface FigureProps {
  src: string
  alt: string
  caption?: string
  width?: string
  height?: string
}

export function Figure({ src, alt, caption, width, height }: FigureProps) {
  return (
    <figure className="my-8">
      <div className="rounded-lg bg-transparent overflow-hidden">
        {width && height ? (
          <Image
            src={src}
            alt={alt}
            width={Number(width)}
            height={Number(height)}
            sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 860px) 720px, (max-width: 1024px) calc(100vw - 304px), 720px"
            className="block w-full h-auto"
          />
        ) : (
          <img src={src} alt={alt} loading="lazy" className="block w-full h-auto" />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
