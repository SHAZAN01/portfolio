"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Photo = { src: string; alt: string };

// Alternating aspect ratios give the columns a hand-laid, editorial rhythm.
const RATIOS = ["4 / 5", "1 / 1", "3 / 4", "4 / 5", "2 / 3"];
// Each column drifts at its own speed and direction as the section scrolls past.
const DRIFT = [-1, 0.75, -0.6, 0.9];

/**
 * A window onto columns of photos that glide against each other as you scroll.
 * Columns: 2 on phones, 3 on tablets, 4 on desktop. Tap a photo to open it full screen.
 */
export function PhotoColumns({ photos }: { photos: Photo[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(4);
  const [open, setOpen] = useState<number | null>(null);

  // Column count follows the viewport.
  useEffect(() => {
    const sm = window.matchMedia("(min-width: 640px)");
    const lg = window.matchMedia("(min-width: 1024px)");
    const set = () => setCols(lg.matches ? 4 : sm.matches ? 3 : 2);
    set();
    sm.addEventListener("change", set);
    lg.addEventListener("change", set);
    return () => { sm.removeEventListener("change", set); lg.removeEventListener("change", set); };
  }, []);

  // Scroll progress of the stage through the viewport, -1 (below) … 1 (above), written to --p.
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight / 2 - (r.top + r.height / 2)) / (window.innerHeight / 2 + r.height / 2);
      el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Deal photos round-robin into columns, then repeat each column so it always overfills the window.
  const columns = Array.from({ length: cols }, (_, c) => {
    const own = photos.map((p, i) => ({ p, i })).filter(({ i }) => i % cols === c);
    const base = own.length ? own : photos.map((p, i) => ({ p, i }));
    const out: { p: Photo; i: number; dup: boolean }[] = base.map((x) => ({ ...x, dup: false }));
    let k = 0;
    while (out.length < 6) { const x = base[k++ % base.length]; out.push({ ...x, dup: true }); }
    return out;
  });

  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);

  return (
    <>
      <div ref={stage} className="cols-stage" aria-label="Photos">
        <div className="cols-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {columns.map((col, c) => (
            <ul key={c} className="cols-col" style={{ ["--drift" as string]: DRIFT[c % DRIFT.length] }}>
              {col.map(({ p, i, dup }, j) => (
                <li key={`${p.src}-${j}`} aria-hidden={dup || undefined}>
                  <button type="button" tabIndex={dup ? -1 : 0} onClick={() => setOpen(i)}
                          aria-label={`Open photo ${i + 1} of ${photos.length}`} className="cols-photo">
                    <span className="relative block w-full" style={{ aspectRatio: RATIOS[(j + c * 2) % RATIOS.length] }}>
                      <Image src={p.src} alt="" fill sizes="(min-width:1024px) 280px, (min-width:640px) 30vw, 46vw"
                             className="object-cover" style={{ objectPosition: "50% 35%" }} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
            className="fixed inset-0 z-[80] grid place-items-center p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
            {open !== null && (
              <figure className="relative w-full max-w-[min(92vw,600px)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-black">
                  <Image src={photos[open].src} alt={photos[open].alt} fill sizes="600px" className="object-contain" />
                </div>
                <Dialog.Title className="sr-only">Photo {open + 1} of {photos.length}</Dialog.Title>
                <Dialog.Description className="sr-only">Use the arrow keys to browse.</Dialog.Description>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="press grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur"><ChevronLeft className="size-5" /></button>
                  <span className="text-sm tabular-nums text-white/70">{open + 1} / {photos.length}</span>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className="press grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur"><ChevronRight className="size-5" /></button>
                </div>
              </figure>
            )}
            <Dialog.Close className="press absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur" aria-label="Close">
              <X className="size-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
