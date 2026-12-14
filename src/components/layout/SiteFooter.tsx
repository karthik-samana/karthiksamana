import { profile } from "@/content/site";
import { LocalTime } from "@/components/ui/LocalTime";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-fog md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Set in Big Shoulders Display and Instrument Sans.
        </p>
        <div className="flex items-center gap-6">
          <LocalTime />
          <a href="#top" className="text-ticket underline decoration-rule underline-offset-4 hover:decoration-amber">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
