import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryImages } from "@/data/restaurant";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : galleryImages[open];

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <h2 className="sr-only">Photo gallery</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <li key={img.caption}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Enlarge photo: ${img.caption}`}
                className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-fade-bottom p-4 text-left opacity-90 transition-opacity group-hover:opacity-100">
                  <span className="block text-xs font-bold uppercase tracking-widest text-primary">{img.group}</span>
                  <span className="block font-display text-lg font-semibold text-foreground">{img.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl border-border bg-background p-3">
          {current && (
            <>
              <img src={current.src} alt={current.alt} className="max-h-[75vh] w-full rounded-lg object-contain" />
              <DialogTitle className="px-2 font-display text-xl">{current.caption}</DialogTitle>
              <DialogDescription className="px-2 pb-2">{current.alt}</DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
