import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Full-width image that opens in a full-screen, pinch/scroll-zoomable
 * overlay on tap — used for infographics whose text is too small to
 * read at in-page size on mobile screens.
 */
export function ZoomableImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ampliar imagen: ${alt}`}
        className="group relative block w-full"
      >
        <img src={src} alt={alt} className={cn("w-full", className)} />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary/80 px-3 py-1.5 text-xs font-semibold text-primary-foreground opacity-90 backdrop-blur transition-opacity group-hover:opacity-100 sm:hidden">
          <ZoomIn className="h-3.5 w-3.5" /> Toca para ampliar
        </span>
        <span className="absolute inset-0 hidden items-center justify-center bg-primary/0 transition-colors group-hover:bg-primary/10 sm:flex">
          <ZoomIn className="h-8 w-8 text-primary opacity-0 drop-shadow transition-opacity group-hover:opacity-100" />
        </span>
      </button>

      {open && mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              className="h-full w-full overflow-auto p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={src}
                alt={alt}
                className="mx-auto min-w-[900px] max-w-none rounded-xl sm:min-w-0 sm:w-full sm:max-w-5xl"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
