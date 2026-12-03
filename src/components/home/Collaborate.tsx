"use client";

import { profile } from "@/content/profile";
import { SocialIcon } from "@/components/site/SocialIcon";
import { ContactForm } from "./ContactForm";

const intents = [
  { label: "Hiring", text: "Data science, ML, or data engineering roles.", topic: "Job or internship", tennis: false },
  { label: "Founding engineer", text: "Early-stage team with data and AI at the core.", topic: "Founding engineer role", tennis: false },
  { label: "Co-founder chat", text: "An idea that needs a technical partner.", topic: "Co-founder conversation", tennis: false },
  { label: "Research", text: "LLM evaluation, machine translation, low-resource languages.", topic: "Research collaboration", tennis: false },
  { label: "Tennis rally", text: "Up for a practice session? Always looking for a hitting partner.", topic: "Tennis rally", tennis: true },
];

function Ball() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#d4f53c" />
      <path d="M4.5 5.5c3.2 3.4 3.2 9.6 0 13M19.5 5.5c-3.2 3.4-3.2 9.6 0 13" fill="none" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}

export function Collaborate() {
  const choose = (topic: string) => {
    window.dispatchEvent(new CustomEvent("contact-topic", { detail: topic }));
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="reveal text-center">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="display mx-auto mt-3 max-w-[14ch] text-[clamp(2.8rem,7.5vw,6rem)]">
            Let&apos;s <span className="grad-text">talk.</span>
          </h2>
          <p className="lede mx-auto mt-5 text-center">Hiring, building a startup, working on language AI, or looking for a tennis rally?</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {intents.map((x) => (
            <li key={x.topic} className={x.tennis ? "col-span-2 sm:col-span-1" : ""}>
              <button onClick={() => choose(x.topic)}
                className={`press grad-border card-sm flex h-full w-full flex-col items-start justify-start p-4 text-left transition-transform hover:-translate-y-0.5 sm:p-5 ${x.tennis ? "tennis-card" : ""}`}>
                <span className="flex items-center gap-2 text-base font-bold tracking-tight sm:text-lg">{x.tennis && <Ball />}{x.label}</span>
                <span className="mt-1 hidden text-sm text-dim sm:block">{x.text}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="hidden sm:block lg:col-span-4">
            <p className="font-semibold">Find me online</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
              {profile.social.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="card-sm flex items-center gap-3 p-3.5 transition-transform hover:-translate-y-0.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card-2"><SocialIcon name={s.key} className="size-5" /></span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{s.label}</span>
                      <span className="block truncate text-sm text-dim">{s.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} className="card-sm flex items-center gap-3 p-3.5 transition-transform hover:-translate-y-0.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue text-white"><SocialIcon name="email" className="size-5" /></span>
                  <span className="min-w-0">
                    <span className="block font-semibold">Email</span>
                    <span className="block truncate text-sm text-dim">{profile.email}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div id="contact-form" className="scroll-mt-24 lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
