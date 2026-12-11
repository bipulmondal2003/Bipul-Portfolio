import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { getGithubStats, type GithubStats } from "@/lib/github";
import { GithubIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

const WEEKS = 15;
const LANG_COLORS = [
  "bg-path",
  "bg-pin",
  "bg-path/60",
  "bg-pin/60",
  "bg-path/35",
  "bg-pin/35",
  "bg-muted/50",
];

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

function Fallback() {
  return (
    <div className="glass rounded-3xl p-8 sm:p-10">
      <p className="text-lg">Live GitHub numbers aren&apos;t loading right now.</p>
      <p className="mt-2 max-w-xl text-muted">
        GitHub&apos;s public API may be busy or rate-limited. The profile always has the latest repositories and
        activity.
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
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div className="glass rounded-3xl p-6 sm:p-8">
        <h3 className="heading text-xl">Recent public activity</h3>
        <div className="mt-5 overflow-x-auto pb-2">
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
                    className={`h-4 w-4 rounded-[4px] sm:h-5 sm:w-5 ${
                      c.future ? "bg-transparent" : cellClass[level(c.count)]
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">
          {stats.totalEvents > 0
            ? `${stats.totalEvents} public contributions in the last 90 days. Each square is one day, and it comes from GitHub's public events feed.`
            : "No public activity in the last 90 days."}
        </p>
      </div>

      <div className="glass flex flex-col rounded-3xl p-6 sm:p-8">
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dd className="heading text-4xl">{f.value}</dd>
              <dt className="text-sm text-muted">{f.label}</dt>
            </div>
          ))}
        </dl>

        {stats.languages.length > 0 && (
          <div className="mt-8">
            <h3 className="heading text-xl">Languages by repository</h3>
            <div
              className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-line/60"
              role="img"
              aria-label={`Languages across ${stats.ownRepos} original repositories: ${stats.languages
                .map((l) => `${l.name} ${Math.round(l.percent)}%`)
                .join(", ")}`}
            >
              {stats.languages.map((l, i) => (
                <span
                  key={l.name}
                  style={{ width: `${l.percent}%` }}
                  className={LANG_COLORS[i % LANG_COLORS.length]}
                />
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {stats.languages.map((l, i) => (
                <li key={l.name} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${LANG_COLORS[i % LANG_COLORS.length]}`} />
                  <span>{l.name}</span>
                  <span className="text-muted">{Math.round(l.percent)}%</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">Counts each non-fork repository by its main language.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export async function GithubActivity() {
  const stats = await getGithubStats();

  return (
    <section id="activity" aria-labelledby="activity-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="activity-title"
          title="GitHub activity"
          note="Pulled from GitHub's public API and refreshed every hour."
        />
        {stats ? <Stats stats={stats} /> : <Fallback />}
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-6 inline-flex items-center gap-1"
        >
          See everything on github.com/{site.githubUser} <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
