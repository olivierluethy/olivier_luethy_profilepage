"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface LightboxImage {
  src: string;
  alt: string;
}

const LightboxContext = createContext<((index: number) => void) | null>(null);

/**
 * Wraps a set of thumbnails. Any `LightboxTrigger` inside opens the shared
 * dialog at its index. Server components can render triggers as children,
 * so sections stay server-rendered.
 */
export function LightboxGroup({
  images,
  children,
}: {
  images: LightboxImage[];
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);

  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) =>
        i === null ? i : (i + delta + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : images[index];
  const many = images.length > 1;

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (startX.current === null) return;
          const dx = event.clientX - startX.current;
          startX.current = null;
          if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
        aria-label={current?.alt ?? "Image viewer"}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        {current ? (
          <div className="relative flex size-full items-center justify-center p-4 sm:p-10">
            <div className="relative size-full">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/60 px-3 py-1.5 font-mono text-hud uppercase text-white hover:border-white"
            >
              Esc ✕
            </button>

            {many ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/60 px-3 py-2 text-white hover:border-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/60 px-3 py-2 text-white hover:border-white"
                >
                  →
                </button>
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-hud uppercase text-white/80">
                  {(index ?? 0) + 1} / {images.length}
                </p>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </LightboxContext.Provider>
  );
}

/** A button that opens the surrounding `LightboxGroup` at `index`. */
export function LightboxTrigger({
  index,
  label,
  className = "",
  children,
}: {
  index: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(LightboxContext);
  return (
    <button
      type="button"
      onClick={() => open?.(index)}
      aria-label={`Enlarge: ${label}`}
      className={`cursor-zoom-in ${className}`}
    >
      {children}
    </button>
  );
}
