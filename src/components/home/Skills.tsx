"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { domains, skillCount } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Skills</p>
            <h2 id="skills-title" className="h-section mt-3">The <span className="grad-text grad-aurora">toolkit.</span></h2>
          </div>
          <p className="lede">{skillCount} tools and methods across research, data and production engineering.</p>
        </div>

        <Tabs.Root defaultValue={domains[0].key} className="reveal card mt-10 overflow-hidden">
          <Tabs.List aria-label="Skill domains" className="flex gap-1 overflow-x-auto border-b border-line p-2 [scrollbar-width:none]">
            {domains.map((d) => (
              <Tabs.Trigger key={d.key} value={d.key}
                className="press shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold text-dim transition-colors hover:text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background sm:text-[15px]">
                {d.title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {domains.map((d) => (
            <Tabs.Content key={d.key} value={d.key} className="panel-in p-6 outline-none sm:p-8">
              <p className="text-lg font-semibold tracking-tight">{d.summary}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {d.groups.map((g) => (
                  <div key={g.label}>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-dim">{g.label}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {g.items.map((s) => <li key={s} className="chip text-[13px]">{s}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
