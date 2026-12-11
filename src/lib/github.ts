import { site } from "@/data/site";

export type LanguageShare = { name: string; count: number; percent: number };

export type GithubStats = {
  publicRepos: number;
  ownRepos: number;
  stars: number;
  followers: number;
  languages: LanguageShare[];
  /** ISO date (yyyy-mm-dd) -> number of public events that day (last ~90 days). */
  activity: Record<string, number>;
  totalEvents: number;
};

type ApiRepo = {
  fork: boolean;
  language: string | null;
  stargazers_count: number;
};

type ApiEvent = {
  type: string;
  created_at: string;
  payload?: { size?: number; commits?: unknown[] };
};

// Overridable for GitHub Enterprise, a proxy, or local testing against a mock.
const API = process.env.GITHUB_API_URL ?? "https://api.github.com";

async function ghFetch<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(`${API}${path}`, {
    headers,
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${path}`);
  return (await res.json()) as T;
}

/**
 * Loads public stats from GitHub's REST API. Returns null if GitHub can't be
 * reached or rate-limits the request, so the UI can fall back gracefully.
 */
export async function getGithubStats(): Promise<GithubStats | null> {
  try {
    const user = site.githubUser;
    const [profile, repos, events] = await Promise.all([
      ghFetch<{ public_repos: number; followers: number }>(`/users/${user}`),
      ghFetch<ApiRepo[]>(`/users/${user}/repos?per_page=100&type=owner`),
      ghFetch<ApiEvent[]>(`/users/${user}/events/public?per_page=100`).catch(
        () => [] as ApiEvent[],
      ),
    ]);

    const own = repos.filter((r) => !r.fork);
    const counts = new Map<string, number>();
    for (const r of own) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const totalWithLang = [...counts.values()].reduce((a, b) => a + b, 0);
    const languages: LanguageShare[] = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({
        name,
        count,
        percent: totalWithLang ? (count / totalWithLang) * 100 : 0,
      }));

    const activity: Record<string, number> = {};
    let totalEvents = 0;
    for (const e of events) {
      const day = e.created_at.slice(0, 10);
      const weight =
        e.type === "PushEvent"
          ? e.payload?.size ?? e.payload?.commits?.length ?? 1
          : 1;
      activity[day] = (activity[day] ?? 0) + weight;
      totalEvents += weight;
    }

    return {
      publicRepos: profile.public_repos,
      ownRepos: own.length,
      stars: own.reduce((sum, r) => sum + r.stargazers_count, 0),
      followers: profile.followers,
      languages,
      activity,
      totalEvents,
    };
  } catch {
    return null;
  }
}
