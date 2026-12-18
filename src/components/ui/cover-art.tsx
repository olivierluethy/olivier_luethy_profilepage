import Image from "next/image";

export interface CoverArtProps {
  coverImage: string;
  favicon: string;
  title: string;
  /** next/image sizes hint for the real-cover case. */
  sizes: string;
  priority?: boolean;
}

/**
 * The image at the top of a project card / the preview fallback. When there is
 * no cover banner it shows the project logo on a panel, and when there is not
 * even a logo it shows a monogram — so a card never renders an empty rectangle.
 */
export function CoverArt({
  coverImage,
  favicon,
  title,
  sizes,
  priority = false,
}: CoverArtProps) {
  if (coverImage) {
    return (
      <Image
        src={coverImage}
        alt={`Cover image for ${title}`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <div className="relative flex size-full items-center justify-center bg-panel">
      {favicon ? (
        <Image
          src={favicon}
          alt={`Logo for ${title}`}
          width={96}
          height={96}
          unoptimized
          className="size-[38%] max-h-24 max-w-24 rounded-xl object-contain transition-transform duration-700 group-hover:scale-[1.06]"
        />
      ) : (
        <>
          {/* Title card: a faint HUD grid with corner brackets, so a project
              without artwork still reads as deliberate, not missing. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60"
          />
          <span aria-hidden="true" className="absolute left-4 top-4 size-4 border-l-2 border-t-2 border-signal" />
          <span aria-hidden="true" className="absolute bottom-4 right-4 size-4 border-b-2 border-r-2 border-signal" />
          <span className="relative max-w-[80%] text-balance text-center font-display text-2xl font-bold text-text transition-colors group-hover:text-signal-ink sm:text-3xl">
            {title}
          </span>
        </>
      )}
    </div>
  );
}
