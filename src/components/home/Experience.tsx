import Image from "next/image";
import { experience, education } from "@/content/experience";
import { certifications } from "@/content/certifications";
import { CertLogo } from "./CertLogo";
import { asset } from "@/lib/photos";
import { Tilt } from "./Tilt";

export function Experience() {
  const teachPhoto = asset("/images/me/leadership.jpg", "");
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="reveal">
          <p className="eyebrow">Experience</p>
          <h2 id="exp-title" className="h-section mt-3">Experience &amp; <span className="grad-text grad-ocean">credentials.</span></h2>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <div className="grid content-start gap-4 lg:col-span-7">
            <ol className="reveal card divide-y divide-line overflow-hidden">
              {experience.map((r) => (
                <li key={r.title + r.period} className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-bold tracking-tight">{r.title}</h3>
                    <span className="flex items-center gap-2 text-sm text-dim">
                      {r.current && <span className="size-1.5 rounded-full bg-green" aria-hidden />}
                      {r.period}
                    </span>
                  </div>
                  <p className="text-sm text-dim">{r.org}</p>
                  <ul className="mt-3 hidden space-y-1.5 sm:block">
                    {r.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-[15px] leading-relaxed">
                        <span aria-hidden className="mt-[10px] size-1 shrink-0 rounded-full bg-blue" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <ol className="reveal card divide-y divide-line overflow-hidden" style={{ ["--d" as string]: "60ms" }}>
              {education.map((e) => (
                <li key={e.degree} className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-bold tracking-tight">{e.degree}</h3>
                    <span className="text-sm text-dim">{e.period}</span>
                  </div>
                  <p className="text-sm text-dim">{e.school}</p>
                  <p className="mt-1 text-sm">{e.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid content-start gap-4 lg:col-span-5">
            <ul className="reveal card divide-y divide-line overflow-hidden" style={{ ["--d" as string]: "90ms" }}>
              {certifications.map((c) => {
                const body = (
                  <>
                    <CertLogo brand={c.brand} />
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">{c.name}</span>
                      <span className="text-sm text-dim">{c.issuer} · {c.issued}{c.expires ? ` – ${c.expires}` : ""}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.id}>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 transition-colors hover:bg-card-2">{body}</a>
                    ) : (
                      <div className="flex items-center gap-4 p-4">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {teachPhoto && (
              <article className="reveal card overflow-hidden" style={{ ["--d" as string]: "160ms" }}>
                <Tilt className="relative aspect-[16/9] bg-card-2" max={6}>
                  <Image src={teachPhoto} alt="Shazan teaching an online data science session" fill sizes="(min-width:1024px) 460px, 100vw"
                         className="object-cover" style={{ objectPosition: "50% 50%" }} />
                  <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">Teaching</span>
                </Tilt>
                <div className="p-5">
                  <h3 className="font-bold tracking-tight">Teaching undergraduates</h3>
                  <p className="text-sm text-dim">Code for India Foundation · 2023</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
