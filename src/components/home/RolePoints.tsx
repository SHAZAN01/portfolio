"use client";

import { useState } from "react";
import type { Point } from "@/content/experience";

/** STAR bullets. Phones show the first two with a toggle; larger screens show all. */
export function RolePoints({ points }: { points: Point[] }) {
  const [open, setOpen] = useState(false);
  const extra = points.length - 2;
  return (
    <>
      <ul className="mt-4 space-y-3">
        {points.map((pt, i) => (
          <li key={pt.lead} className={`${i >= 2 && !open ? "hidden sm:flex" : "flex"} gap-2.5 text-[15px] leading-relaxed`}>
            <span aria-hidden className="mt-[10px] size-1 shrink-0 rounded-full bg-blue" />
            <span><span className="font-semibold">{pt.lead}</span> <span className="text-dim">{pt.text}</span></span>
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
                className="press mt-3 rounded-full border border-line px-3 py-1.5 text-sm font-medium text-blue sm:hidden">
          {open ? "Show less" : `Show ${extra} more`}
        </button>
      )}
    </>
  );
}
