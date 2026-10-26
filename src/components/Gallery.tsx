import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { Photo } from "@/lib/media";

/* Masonry grid of photos that opens a full-screen lightbox. */
export function Gallery({ photos, columns = 3, dark = false }: { photos: Photo[]; columns?: 2 | 3 | 4; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const cols = { 2: "sm:columns-2", 3: "sm:columns-2 lg:columns-3", 4: "sm:columns-2 lg:columns-4" }[columns];

  return (
    <>
      <div className={`columns-1 ${cols} gap-4`}>
        {photos.map((p, i) => (
          <Reveal key={p.src} delay={(i % 6) * 0.04} className="mb-4 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
              <div className="overflow-hidden bg-surface">
                <img
                  src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async"
                  className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className={`mt-2 type-mono ${dark ? "text-white/50" : "text-muted-foreground"}`}>{p.caption}</div>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </>
  );
}

/* A single captioned photo, used inline within sections. */
export function Figure({ photo, className = "", imgClassName = "" }: { photo: Photo; className?: string; imgClassName?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden bg-surface">
        <img src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" decoding="async" className={`w-full h-auto ${imgClassName}`} />
      </div>
      <figcaption className="mt-2 type-mono text-muted-foreground">{photo.caption}</figcaption>
    </figure>
  );
}

function Lightbox({ photos, index, onChange }: { photos: Photo[]; index: number | null; onChange: (i: number | null) => void }) {
  const step = useCallback(
    (d: number) => index !== null && onChange((index + d + photos.length) % photos.length),
    [index, onChange, photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onChange, step]);

  const p = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          role="dialog" aria-modal aria-label={p.caption}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-ink/95 flex flex-col items-center justify-center p-4 md:p-10"
          onClick={() => onChange(null)}
        >
          <motion.img
            key={p.src} src={p.src} alt={p.alt}
            initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
            className="max-h-[80vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="mt-5 flex items-center gap-6 text-white" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="size-10 rounded-full border border-white/30 hover:bg-white hover:text-ink transition-colors">←</button>
            <div className="type-mono text-white/70 text-center max-w-md">
              {p.caption} <span className="text-white/40">· {index! + 1}/{photos.length}</span>
            </div>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className="size-10 rounded-full border border-white/30 hover:bg-white hover:text-ink transition-colors">→</button>
          </div>
          <button type="button" aria-label="Close" onClick={() => onChange(null)} className="absolute top-5 right-5 size-10 text-white text-2xl">×</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
