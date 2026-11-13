interface VideoFigureProps {
  id: string
  src: string
  poster: string
  label: string
  caption: string
  width?: number
  height?: number
}

export function VideoFigure({ id, src, poster, label, caption, width = 1920, height = 1080 }: VideoFigureProps) {
  return (
    <figure id={id} className="not-prose my-8 scroll-mt-24">
      <video
        aria-label={label}
        className="block h-auto w-full rounded-lg bg-muted"
        width={width}
        height={height}
        poster={poster}
        controls
        playsInline
        preload="none"
      >
        <source src={src} type="video/mp4" />
        <a href={src}>Open the video</a>
      </video>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}
