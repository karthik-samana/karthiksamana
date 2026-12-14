import { profile, statusBoard, type BoardStatus } from "@/content/site";
import { SplitFlap } from "@/components/ui/SplitFlap";

const statusStyles: Record<BoardStatus, { dot: string; text: string }> = {
  landed: { dot: "bg-go", text: "text-go" },
  presented: { dot: "bg-sky", text: "text-sky" },
  boarding: { dot: "bg-amber pulse-dot", text: "text-amber" },
};

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col pt-24 md:pt-28">
      <div className="shell flex flex-1 flex-col">
        <p className="max-w-[40ch] text-fog">
          {profile.role} at {profile.company}, {profile.location}
        </p>

        <h1 id="hero-title" className="mt-8 md:mt-10">
          <span className="sr-only">{profile.name}</span>
          <span
            aria-hidden="true"
            className="flex flex-col gap-[0.08em] font-display text-[clamp(3.1rem,min(15.5vw,17svh),10.5rem)] font-extrabold leading-none text-ticket"
          >
            <SplitFlap text={profile.firstName} delay={250} replayOnHover />
            <SplitFlap text={profile.lastName} delay={650} replayOnHover />
          </span>
        </h1>

        <div className="mt-auto grid gap-12 pb-10 pt-12 lg:grid-cols-12 lg:items-end lg:gap-8 md:pb-12">
          <div className="lg:col-span-5">
            <p className="max-w-[34ch] text-[clamp(1.25rem,2.1vw,1.6rem)] leading-snug text-ticket">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center rounded-full bg-amber px-6 font-medium text-night transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-ticket"
              >
                See selected work
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-full border border-rule px-6 text-ticket transition-colors duration-300 hover:border-ticket"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="mb-3 text-left text-fog">Status of recent work</caption>
              <thead>
                <tr className="border-b border-rule text-fog">
                  <th scope="col" className="py-2 pr-4 font-normal">
                    Work
                  </th>
                  <th scope="col" className="hidden py-2 pr-4 font-normal sm:table-cell">
                    Stage
                  </th>
                  <th scope="col" className="py-2 pr-4 font-normal">
                    When
                  </th>
                  <th scope="col" className="py-2 font-normal">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {statusBoard.map((row, i) => (
                  <tr key={row.work} className="border-b border-rule/60">
                    <th scope="row" className="py-3 pr-4 font-normal">
                      <span className="sr-only">{row.work}</span>
                      <SplitFlap
                        text={row.work}
                        delay={1300 + i * 220}
                        stagger={30}
                        flips={5}
                        className="gap-[0.05em] font-display text-xl font-bold text-amber"
                        cellClassName="w-[0.66em]! h-[1.3em]!"
                      />
                    </th>
                    <td className="hidden py-3 pr-4 text-ticket sm:table-cell">{row.stage}</td>
                    <td className="tabular py-3 pr-4 text-ticket">{row.when}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center gap-2 ${statusStyles[row.status].text}`}>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${statusStyles[row.status].dot}`}
                        />
                        {row.statusLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
