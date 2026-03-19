// lib/leetcodeApi.ts
// Server-side GraphQL client for LeetCode API

export interface SubmissionStats {
  difficulty: string;
  count: number;
  submissions: number;
}

export interface TagProblemCount {
  tagName: string;
  tagSlug: string;
  problemsSolved: number;
}

export interface SubmissionCalendarEntry {
  date: string; // ISO date string
  count: number;
}

export interface LeetCodeData {
  username: string;
  ranking: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalQuestions: number;
  easyTotal: number;
  mediumTotal: number;
  hardTotal: number;
  topicTags: TagProblemCount[];
  submissionCalendar: SubmissionCalendarEntry[];
  recentSubmissions: { title: string; statusDisplay: string; timestamp: string }[];
}

const LEETCODE_GRAPHQL = "https://leetcode.com/graphql";

const STATS_QUERY = `
query userStats($username: String!) {
  matchedUser(username: $username) {
    username
    profile {
      ranking
    }
    submitStats: submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
        submissions
      }
    }
    tagProblemCounts {
      advanced {
        tagName
        tagSlug
        problemsSolved
      }
      intermediate {
        tagName
        tagSlug
        problemsSolved
      }
      fundamental {
        tagName
        tagSlug
        problemsSolved
      }
    }
    submissionCalendar
  }
  allQuestionsCount {
    difficulty
    count
  }
  recentAcSubmissionList(username: $username, limit: 10) {
    title
    statusDisplay: status
    timestamp
  }
}
`;

async function gqlFetch(query: string, variables: Record<string, unknown>) {
  const res = await fetch(LEETCODE_GRAPHQL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
    },
    body: JSON.stringify({ query, variables }),
    // No cache so we always get fresh data
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`LeetCode API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  if (json.errors) {
    throw new Error(json.errors[0]?.message ?? "GraphQL error");
  }
  return json.data;
}

function parseCalendar(raw: string): SubmissionCalendarEntry[] {
  try {
    const obj: Record<string, number> = JSON.parse(raw);
    // Convert unix timestamps → ISO date strings, keep last 180 days
    const cutoff = Date.now() / 1000 - 180 * 24 * 60 * 60;
    return Object.entries(obj)
      .filter(([ts]) => Number(ts) >= cutoff)
      .map(([ts, count]) => ({
        date: new Date(Number(ts) * 1000).toISOString().split("T")[0],
        count,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

export async function fetchLeetCodeData(username: string): Promise<LeetCodeData> {
  const data = await gqlFetch(STATS_QUERY, { username });

  const user = data.matchedUser;
  if (!user) {
    throw new Error(`User "${username}" not found on LeetCode.`);
  }

  // Submission stats
  const acStats: SubmissionStats[] = user.submitStats.acSubmissionNum;
  const totalSolved = acStats.find((s) => s.difficulty === "All")?.count ?? 0;
  const easySolved = acStats.find((s) => s.difficulty === "Easy")?.count ?? 0;
  const mediumSolved = acStats.find((s) => s.difficulty === "Medium")?.count ?? 0;
  const hardSolved = acStats.find((s) => s.difficulty === "Hard")?.count ?? 0;

  // Total questions
  const allQ: { difficulty: string; count: number }[] = data.allQuestionsCount;
  const totalQuestions = allQ.find((q) => q.difficulty === "All")?.count ?? 0;
  const easyTotal = allQ.find((q) => q.difficulty === "Easy")?.count ?? 0;
  const mediumTotal = allQ.find((q) => q.difficulty === "Medium")?.count ?? 0;
  const hardTotal = allQ.find((q) => q.difficulty === "Hard")?.count ?? 0;

  // Topic tags — merge all three buckets, sort by problemsSolved desc
  const tagMap = new Map<string, TagProblemCount>();
  const allTags = [
    ...user.tagProblemCounts.advanced,
    ...user.tagProblemCounts.intermediate,
    ...user.tagProblemCounts.fundamental,
  ] as TagProblemCount[];
  for (const tag of allTags) {
    const existing = tagMap.get(tag.tagSlug);
    if (existing) {
      existing.problemsSolved += tag.problemsSolved;
    } else {
      tagMap.set(tag.tagSlug, { ...tag });
    }
  }
  const topicTags = Array.from(tagMap.values())
    .sort((a, b) => b.problemsSolved - a.problemsSolved)
    .slice(0, 12);

  // Calendar
  const submissionCalendar = parseCalendar(user.submissionCalendar ?? "{}");

  // Recent submissions
  const recentSubmissions = (data.recentAcSubmissionList ?? []).map(
    (s: { title: string; statusDisplay: string; timestamp: string }) => ({
      title: s.title,
      statusDisplay: s.statusDisplay ?? "Accepted",
      timestamp: new Date(Number(s.timestamp) * 1000).toISOString(),
    })
  );

  return {
    username: user.username,
    ranking: user.profile.ranking,
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalQuestions,
    easyTotal,
    mediumTotal,
    hardTotal,
    topicTags,
    submissionCalendar,
    recentSubmissions,
  };
}
