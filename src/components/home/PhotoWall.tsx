"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Photo = { src: string; caption: string; alt: string };

/** Two rows of polaroids drifting in opposite directions. Hover pauses; tap opens a lightbox. */
export function PhotoWall({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const half = Math.ceil(photos.length / 2);
  // Repeat each row so one copy is wider than any screen, then duplicate it for a seamless loop.
  const fill = (row: Photo[]) => { let out = row; while (out.length < 9) out = out.concat(row); return out; };
  const rows = [fill(photos.slice(0, half)), fill(photos.slice(half).length ? photos.slice(half) : photos)];
  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);

  return (
    <>
      <div className="wall space-y-5" aria-label="Photos">
        {rows.map((row, r) => (
          <div key={r} className="wall-row overflow-hidden">
            <ul className={`wall-track ${r === 1 ? "wall-reverse" : ""}`}>
              {[...row, ...row].map((p, i) => {
                const idx = photos.indexOf(p);
                const dup = i >= row.length || row.indexOf(p) !== i;
                return (
                  <li key={`${p.src}-${i}`} aria-hidden={dup || undefined}>
                    <button type="button" tabIndex={dup ? -1 : 0} onClick={() => setOpen(idx)}
                      aria-label={`Open photo${p.caption ? `: ${p.caption}` : ""}`}
                      className="polaroid" style={{ ["--r" as string]: `${((i * 7) % 5) - 2}deg` }}>
                      <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-neutral-200">
                        <Image src={p.src} alt="" fill sizes="(min-width:640px) 220px, 150px" className="object-cover" style={{ objectPosition: "50% 30%" }} />
                      </span>
                      <span className="mt-2 block truncate text-center text-[12px] font-medium text-neutral-700">{p.caption || " "}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <Dialog.Root open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
            className="fixed inset-0 z-[80] grid place-items-center p-4 outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
            {open !== null && (
              <figure className="relative w-full max-w-[min(92vw,560px)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-black">
                  <Image src={photos[open].src} alt={photos[open].alt} fill sizes="560px" className="object-contain" />
                </div>
                <Dialog.Title className="mt-4 text-center text-base font-semibold text-white">{photos[open].caption || "Photo"}</Dialog.Title>
                <Dialog.Description className="sr-only">Photo {open + 1} of {photos.length}. Use the arrow keys to browse.</Dialog.Description>
                <div className="mt-3 flex items-center justify-center gap-3">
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
