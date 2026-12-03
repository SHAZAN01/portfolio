import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publications, type Publication } from "@/content/research";
import { asset } from "@/lib/photos";
import { Tilt } from "./Tilt";

function Authors({ text }: { text: string }) {
  const names = text.split(", ");
  return (
    <p className="mt-2 text-[13px] leading-snug text-dim">
      {names.map((n, i) => (
        <span key={n}>
          {n.includes("Mohammed") ? <span className="font-semibold text-foreground">{n}</span> : n}
          {i < names.length - 1 ? ", " : ""}
        </span>
      ))}
    </p>
  );
}

const STAT_BG = [
  "radial-gradient(120% 120% at 0% 0%, #2997ff 0%, transparent 55%), radial-gradient(120% 120% at 100% 100%, #a855f7 0%, transparent 60%)",
  "radial-gradient(120% 120% at 100% 0%, #ec4899 0%, transparent 55%), radial-gradient(120% 120% at 0% 100%, #ff9f0a 0%, transparent 60%)",
];

function Published({ p, i }: { p: Publication; i: number }) {
  const photo = p.photo ? asset(p.photo, "") : "";
  return (
    <li className="reveal" style={{ ["--d" as string]: `${i * 90}ms` }}>
      <article className="card flex h-full flex-col overflow-hidden">
        {photo && (
          <Tilt className="relative aspect-[16/9] bg-card-2" max={6}>
            <Image src={photo} alt={`Shazan at ${p.venue.split(" · ")[0]}`} fill sizes="(min-width:1024px) 560px, 90vw"
                   className="object-cover" style={{ objectPosition: "50% 30%" }} />
            <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {p.venue.split(" · ")[0]}
            </span>
          </Tilt>
        )}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <p className="text-xs font-medium text-dim">{p.venue}</p>
          <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight sm:text-xl">{p.title}</h3>
          <Authors text={p.authors} />
          <p className="mt-4 border-l-2 border-blue pl-3 text-[15px] leading-relaxed">{p.findings[0]}</p>
          {p.project && (
            <Link href={`/projects/${p.project}`} className="link mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium">
              Read the summary <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          )}
        </div>
      </article>
    </li>
  );
}

function Manuscript({ p, i }: { p: Publication; i: number }) {
  const photo = p.photo ? asset(p.photo, "") : "";
  return (
    <li className="reveal" style={{ ["--d" as string]: `${i * 80}ms` }}>
      <article className="card flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/9] overflow-hidden bg-card-2">
          {photo ? (
            <>
              <Image src={photo} alt={`First page of ${p.title}`} fill sizes="(min-width:1024px) 400px, 86vw" className="object-cover object-top" />
              {p.stat && (
                <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {p.stat.value} {p.stat.label}
                </span>
              )}
            </>
          ) : (
            <>
              <div aria-hidden className="absolute inset-0 opacity-80" style={{ background: STAT_BG[i % STAT_BG.length] }} />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_30%,var(--card-2))]" />
              {p.stat && (
                <div className="absolute inset-x-6 bottom-5">
                  <p className="display text-5xl text-white drop-shadow-sm">{p.stat.value}</p>
                  <p className="mt-1 text-sm font-medium text-white/85">{p.stat.label}</p>
                </div>
              )}
            </>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-medium text-dim">{p.venue}</p>
          <h3 className="mt-2 font-bold leading-snug tracking-tight">{p.title}</h3>
          {p.role && <p className="mt-1.5 text-xs font-semibold text-blue">{p.role}</p>}
          <ul className="mt-4 space-y-2.5">
            {p.findings.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm leading-relaxed text-dim">
                <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-violet" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </li>
  );
}

export function Research() {
  const published = publications.filter((p) => p.group === "published");
  const manuscripts = publications.filter((p) => p.group === "manuscript");
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Research</p>
          <h2 id="research-title" className="h-section mt-3">Published <span className="grad-text grad-violet">work.</span></h2>
        </div>

        <ul className="m-scroll mt-10 grid gap-4 lg:grid-cols-2">
          {published.map((p, i) => <Published key={p.id} p={p} i={i} />)}
        </ul>

        <div className="reveal mt-14 flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-tight">Manuscripts</h3>
          <p className="text-sm text-dim">2026</p>
        </div>
        <ul className="m-scroll mt-5 grid gap-4 lg:grid-cols-3">
          {manuscripts.map((p, i) => <Manuscript key={p.id} p={p} i={i} />)}
        </ul>
      </div>
    </section>
  );
}
