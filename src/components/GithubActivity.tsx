import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { getGithubStats, type GithubStats } from "@/lib/github";
import { GithubIcon } from "./Icons";

const WEEKS = 15;
const LANG_COLORS = ["bg-path", "bg-pin", "bg-glow", "bg-path/55", "bg-pin/55", "bg-glow/55", "bg-muted/50"];

function buildGrid(activity: Record<string, number>) {
  // Columns are weeks (Sunday first), ending with the current week.
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - WEEKS * 7 + 1);

  const weeks: { date: string; count: number; future: boolean }[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const col: { date: string; count: number; future: boolean }[] = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(start);
      day.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = day.toISOString().slice(0, 10);
      col.push({ date: key, count: activity[key] ?? 0, future: day > today });
    }
    weeks.push(col);
  }
  return weeks;
}

const level = (n: number) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : 3);
const cellClass = ["bg-line/60", "bg-path/30", "bg-path/60", "bg-path"];

function Header() {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-path to-pin text-on">
        <GithubIcon size={24} />
      </span>
      <a
        href={site.github}
        target="_blank"
        rel="noopener noreferrer"
        className="link inline-flex items-center gap-1 text-sm"
      >
        @{site.githubUser} <ArrowUpRight size={15} aria-hidden />
      </a>
    </div>
  );
}

function Fallback() {
  return (
    <div>
      <Header />
      <h3 className="heading mt-6 text-2xl">GitHub</h3>
      <p className="mt-3 max-w-md text-muted">
        Live GitHub numbers aren&apos;t loading right now. GitHub&apos;s public API may be busy or rate-limited. The
        profile always has the latest repositories and activity.
      </p>
      <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
        <GithubIcon size={16} /> Open GitHub profile
      </a>
    </div>
  );
}

function Stats({ stats }: { stats: GithubStats }) {
  const weeks = buildGrid(stats.activity);
  const facts = [
    { label: "Public repositories", value: stats.publicRepos },
    stats.stars > 0 && { label: "Stars earned", value: stats.stars },
    stats.followers > 0 && { label: "Followers", value: stats.followers },
  ].filter(Boolean) as { label: string; value: number }[];

  return (
    <div>
      <Header />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h3 className="heading text-2xl sm:text-3xl">GitHub</h3>
        <dl className="flex flex-wrap gap-x-8 gap-y-3">
          {facts.map((f) => (
            <div key={f.label}>
              <dd className="heading text-4xl">{f.value}</dd>
              <dt className="text-sm text-muted">{f.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8">
        <p className="text-sm font-medium">Recent public activity</p>
        <div data-lenis-prevent className="mt-3 overflow-x-auto pb-2">
          <div
            role="img"
            aria-label={`${stats.totalEvents} public contributions in the last 90 days`}
            className="inline-flex gap-1.5"
          >
            {weeks.map((col, wi) => (
              <div key={wi} className="flex flex-col gap-1.5">
                {col.map((c) => (
                  <span
                    key={c.date}
                    title={c.future ? "" : `${c.count} on ${c.date}`}
                    className={`h-4 w-4 rounded-[4px] sm:h-[18px] sm:w-[18px] ${
                      c.future ? "bg-transparent" : cellClass[level(c.count)]
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm text-muted">
          {stats.totalEvents > 0
            ? `${stats.totalEvents} public contributions in the last 90 days, from GitHub's public events feed.`
            : "No public activity in the last 90 days."}
        </p>
      </div>

      {stats.languages.length > 0 && (
        <div className="mt-8">
          <p className="text-sm font-medium">Languages by repository</p>
          <div
            className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-line/60"
            role="img"
            aria-label={`Languages across ${stats.ownRepos} original repositories: ${stats.languages
              .map((l) => `${l.name} ${Math.round(l.percent)}%`)
              .join(", ")}`}
          >
            {stats.languages.map((l, i) => (
              <span key={l.name} style={{ width: `${l.percent}%` }} className={LANG_COLORS[i % LANG_COLORS.length]} />
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {stats.languages.map((l, i) => (
              <li key={l.name} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${LANG_COLORS[i % LANG_COLORS.length]}`} />
                {l.name}
                <span className="text-muted">{Math.round(l.percent)}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">Each non-fork repository counted by its main language.</p>
        </div>
      )}
    </div>
  );
}

/** Live GitHub numbers (refreshed hourly), with a graceful fallback when the API is unavailable. */
export async function GithubCard() {
  const stats = await getGithubStats();
  return stats ? <Stats stats={stats} /> : <Fallback />;
}
