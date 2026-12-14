"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { skillGroups } from "@/content/site";

const allSkills = skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.name })));

export function Skills() {
  const [selected, setSelected] = useState("C++");
  const reduce = useReducedMotion();
  const skill = allSkills.find((s) => s.name === selected) ?? allSkills[0];

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-rule">
      <div className="shell py-[clamp(5rem,12vw,10rem)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="skills-title" className="section-title lg:col-span-7">
            Skills
          </h2>
          <p className="max-w-[42ch] text-fog lg:col-span-4 lg:col-start-9">
            A list is easy to write. Pick a skill to see where I have actually used it.
          </p>
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            {skillGroups.map((group) => (
              <div
                key={group.name}
                role="group"
                aria-labelledby={`skills-${group.name.replace(/\W+/g, "-").toLowerCase()}`}
                className="grid gap-3 border-t border-rule py-6 md:grid-cols-8 md:gap-8"
              >
                <h3
                  id={`skills-${group.name.replace(/\W+/g, "-").toLowerCase()}`}
                  className="text-sm text-fog md:col-span-2 md:pt-2"
                >
                  {group.name}
                </h3>
                <ul className="flex flex-wrap gap-x-1 gap-y-1 md:col-span-6">
                  {group.skills.map((s) => {
                    const isSelected = s.name === selected;
                    return (
                      <li key={s.name}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelected(s.name)}
                          className={`relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-lg transition-colors duration-200 ${
                            isSelected ? "bg-ticket text-night" : "text-ticket hover:bg-deck"
                          }`}
                        >
                          {s.name}
                          {s.usedIn && (
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${isSelected ? "bg-night" : "bg-amber"}`}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            <p className="flex items-center gap-2 border-t border-rule pt-6 text-sm text-fog">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
              Used in shipped work or projects listed on this page
            </p>
          </div>

          <aside aria-label="Where this skill was used" className="lg:col-span-4">
            <div className="rounded-lg border border-rule bg-deck p-6 sm:p-8 lg:sticky lg:top-28">
              <div aria-live="polite" aria-atomic="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={skill.name}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-sm text-fog">{skill.group}</p>
                    <p className="mt-2 font-display text-5xl font-bold leading-none text-ticket">{skill.name}</p>
                    {skill.usedIn ? (
                      <>
                        <p className="mt-8 text-sm text-fog">Used in</p>
                        <ul className="mt-3 space-y-0">
                          {skill.usedIn.map((u) => (
                            <li key={u} className="border-t border-rule py-3 text-ticket last:border-b">
                              {u}
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="mt-8 text-fog">
                        Working knowledge. It does not feature in the work on this page yet, so I would rather not
                        oversell it.
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
