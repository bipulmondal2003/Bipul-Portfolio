import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-10">
      <div className="container-x flex flex-col items-start justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js, Tailwind CSS and Framer Motion.
        </p>
        <a href="#top" className="inline-flex items-center gap-2 transition hover:text-path">
          Back to top <ArrowUp size={16} aria-hidden />
        </a>
      </div>
    </footer>
  );
}
