import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-rule">
      <div className="shell grid gap-12 py-[clamp(5rem,12vw,10rem)] lg:grid-cols-12 lg:gap-8">
        <h2 id="about-title" className="text-sm text-fog lg:col-span-2">
          About
        </h2>

        <div className="lg:col-span-10">
          <p className="max-w-[24ch] text-[clamp(1.9rem,4.4vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ticket">
            {about.statement}
          </p>

          <div className="mt-16 grid gap-12 md:grid-cols-10 md:gap-8">
            <div className="space-y-5 text-fog md:col-span-5">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[60ch]">
                  {p}
                </p>
              ))}
            </div>

            <dl className="md:col-span-4 md:col-start-7">
              {about.facts.map((fact) => (
                <div
                  key={fact.term}
                  className="grid grid-cols-[7rem_1fr] gap-4 border-t border-rule py-4 last:border-b"
                >
                  <dt className="text-sm text-fog">{fact.term}</dt>
                  <dd className="text-ticket">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
