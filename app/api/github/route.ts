import { NextResponse } from "next/server";

const USERNAME = "mridul891";
const CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${USERNAME}`;
const EVENTS_URL = `https://api.github.com/users/${USERNAME}/events/public?per_page=50`;

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type ContributionsResponse = {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
};

type GithubEvent = {
  type: string;
  repo?: { name?: string };
  created_at?: string;
  payload?: {
    head?: string;
    commits?: Array<{
      sha?: string;
      message?: string;
    }>;
  };
};

type RecentCommit = {
  repo: string;
  message: string;
  date: string;
  url: string;
};

function githubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function trimCommitMessage(message: string): string {
  return message.replace(/\s+/g, " ").trim().slice(0, 120);
}

async function resolveCommitMessage(
  repo: string,
  sha: string,
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/commits/${sha}`,
      {
        headers: githubHeaders(),
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) {
      return null;
    }
    const data = (await res.json()) as { commit?: { message?: string } };
    return data.commit?.message ?? null;
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const [contributionsRes, eventsRes] = await Promise.all([
      fetch(CONTRIBUTIONS_URL, {
        next: { revalidate: 3600 },
      }),
      fetch(EVENTS_URL, {
        headers: githubHeaders(),
        next: { revalidate: 3600 },
      }),
    ]);

    if (!contributionsRes.ok) {
      throw new Error(`Failed contributions fetch: ${contributionsRes.status}`);
    }

    if (!eventsRes.ok) {
      throw new Error(`Failed events fetch: ${eventsRes.status}`);
    }

    const contributionsData =
      (await contributionsRes.json()) as ContributionsResponse;
    const eventsData = (await eventsRes.json()) as GithubEvent[];

    const allContributions = contributionsData.contributions ?? [];
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const latestContributions = allContributions
      .filter((day) => new Date(day.date) <= today)
      .sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      )
      .slice(-365);

    const pushEvents = eventsData
      .filter((event) => event.type === "PushEvent")
      .map((event) => {
        const repo = event.repo?.name;
        const date = event.created_at;
        // GitHub's events payload includes inline commits only sometimes;
        // fall back to the push head SHA when the commits array is missing.
        const inlineCommit = event.payload?.commits?.find(
          (commit) => commit.sha && commit.message,
        );
        const sha = inlineCommit?.sha ?? event.payload?.head;

        if (!repo || !date || !sha) {
          return null;
        }

        return {
          repo,
          date,
          sha,
          message: inlineCommit?.message ?? null,
        };
      })
      .filter(
        (event): event is NonNullable<typeof event> => event !== null,
      )
      .slice(0, 8);

    const recentCommits: RecentCommit[] = (
      await Promise.all(
        pushEvents.map(async (event) => {
          const message =
            event.message ?? (await resolveCommitMessage(event.repo, event.sha));

          if (!message) {
            return null;
          }

          return {
            repo: event.repo,
            message: trimCommitMessage(message),
            date: event.date,
            url: `https://github.com/${event.repo}/commit/${event.sha}`,
          };
        }),
      )
    ).filter((commit): commit is RecentCommit => commit !== null);

    const currentYear = new Date().getFullYear().toString();
    const totalByYear = contributionsData.total ?? {};

    return NextResponse.json(
      {
        username: USERNAME,
        generatedAt: new Date().toISOString(),
        currentYearContributions: totalByYear[currentYear] ?? 0,
        lifetimeContributions: Object.values(totalByYear).reduce(
          (sum, value) => sum + value,
          0,
        ),
        contributions: latestContributions,
        recentCommits,
      },
      {
        headers: {
          "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        username: USERNAME,
        generatedAt: new Date().toISOString(),
        currentYearContributions: 0,
        lifetimeContributions: 0,
        contributions: [],
        recentCommits: [],
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch GitHub activity",
      },
      { status: 200 },
    );
  }
}
