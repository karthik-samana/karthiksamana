import { profile } from "@/content/site";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { ContactForm } from "@/components/ui/ContactForm";

const links = [
  { label: "LinkedIn", href: profile.linkedin, external: true },
  { label: "GitHub", href: profile.github, external: true },
  { label: "Résumé (PDF)", href: profile.resume, external: false },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-rule">
      <div className="shell py-[clamp(5rem,12vw,10rem)]">
        <h2 id="contact-title" className="text-sm text-fog">
          Contact
        </h2>
        <p className="mt-6 max-w-[18ch] font-display text-[clamp(2.75rem,8vw,7rem)] font-bold leading-[0.92] text-ticket">
          Got a system that should be faster, cheaper or more correct?
        </p>

        <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="max-w-[48ch] text-fog">
              Write to me about backend systems, data migrations, or anything on this page. I usually reply within a
              couple of days.
            </p>
            <div className="mt-10">
              <ContactForm fallbackEmail={profile.email} />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="text-sm text-fog">Prefer email?</h3>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 inline-block break-all text-[clamp(1.25rem,2vw,1.6rem)] text-amber underline decoration-amber/30 decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-amber"
            >
              {profile.email}
            </a>
            <div className="mt-5">
              <CopyEmail email={profile.email} />
            </div>

            <ul className="mt-12">
              {links.map((link) => (
                <li key={link.label} className="border-t border-rule last:border-b">
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noreferrer" } : { download: true })}
                    className="group flex min-h-14 items-center justify-between gap-4 py-4 text-lg text-ticket"
                  >
                    <span>
                      {link.label}
                      {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                    </span>
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="text-fog transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
                    >
                      {link.external ? (
                        <path d="M3.5 2.5h6v6M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.2" />
                      ) : (
                        <path d="M6 1.5v7M3 5.5l3 3 3-3M2 10.5h8" stroke="currentColor" strokeWidth="1.2" />
                      )}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
