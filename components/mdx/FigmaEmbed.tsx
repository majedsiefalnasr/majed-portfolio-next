interface FigmaEmbedProps {
  /** A figma.com proto/file/design URL. */
  url: string;
  /** Accessible label / caption for the embedded prototype. */
  title?: string;
  /** Aspect ratio of the frame, e.g. "16/10" (desktop) or "9/16" (mobile). */
  ratio?: string;
}

/**
 * Live Figma prototype embedded in an MDX work entry. Visitors can click
 * through the actual prototype inline. Server Component.
 */
export function FigmaEmbed({
  url,
  title = "Figma prototype",
  ratio = "16/10",
}: FigmaEmbedProps) {
  const src = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  return (
    <figure className="my-8">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allowFullScreen
        className="w-full rounded-large bg-surface ring-1 ring-ink/10"
        style={{ aspectRatio: ratio }}
      />
      <figcaption className="mt-3 text-sm text-body">{title}</figcaption>
    </figure>
  );
}
