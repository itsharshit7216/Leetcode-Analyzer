// app/page.tsx
// Main dashboard page

"use client";

import { useState } from "react";
import { useLeetcodeData } from "@/hooks/useLeetcodeData";
import { generateSuggestions } from "@/utils/suggestionEngine";
import UsernameInput from "@/components/UsernameInput";
import StatCard from "@/components/StatCard";
import DifficultyPieChart from "@/components/DifficultyPieChart";
import TopicBarChart from "@/components/TopicBarChart";
import SubmissionLineChart from "@/components/SubmissionLineChart";
import SuggestionBox from "@/components/SuggestionBox";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function HomePage() {
  const [searchedUser, setSearchedUser] = useState<string>("");
  const { data, status, error, fetchData } = useLeetcodeData();

  const handleSearch = (username: string) => {
    setSearchedUser(username);
    fetchData(username);
  };

  const suggestions = data ? generateSuggestions(data) : [];

  return (
    <div className="grid-bg min-h-screen">
      {/* Ambient glow blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-yellow-400/5 blur-3xl animate-glow-pulse" />
        <div className="absolute top-1/2 right-0 h-96 w-96 rounded-full bg-purple-600/5 blur-3xl animate-glow-pulse [animation-delay:1.5s]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-blue-600/5 blur-3xl animate-glow-pulse [animation-delay:3s]" />
      </div>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* ── Hero Header ────────────────────────────────────────── */}
        <header className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/5 px-4 py-1.5 text-xs font-medium text-yellow-400 mb-5 tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500" />
            </span>
            Live Analytics
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            LeetCode{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Progress Analyzer
            </span>
          </h1>
          <p className="mt-4 text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Enter your LeetCode username to visualize your progress, discover patterns,
            and get personalized improvement tips.
          </p>
        </header>

        {/* ── Search Input ───────────────────────────────────────── */}
        <div className="mb-12 animate-fade-in [animation-delay:150ms]">
          <UsernameInput
            onSubmit={handleSearch}
            isLoading={status === "loading"}
          />
        </div>

        {/* ── Loading ────────────────────────────────────────────── */}
        {status === "loading" && <LoadingSpinner />}

        {/* ── Error ─────────────────────────────────────────────── */}
        {status === "error" && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-center animate-fade-in">
            <p className="text-4xl mb-3">😓</p>
            <p className="text-red-400 font-semibold text-lg">Something went wrong</p>
            <p className="text-gray-500 mt-1 text-sm">{error}</p>
            {error?.includes("not found") && (
              <p className="text-gray-600 text-xs mt-3">
                Double-check the username at{" "}
                <a
                  href={`https://leetcode.com/${searchedUser}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 underline hover:text-yellow-300"
                >
                  leetcode.com/{searchedUser}
                </a>
              </p>
            )}
          </div>
        )}

        {/* ── Dashboard ─────────────────────────────────────────── */}
        {status === "success" && data && (
          <div className="space-y-8">
            {/* Profile header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {data.username}
                </h2>
                <p className="text-gray-500 text-sm mt-0.5">
                  Global Rank:{" "}
                  <span className="text-yellow-400 font-semibold">
                    #{data.ranking?.toLocaleString() ?? "N/A"}
                  </span>
                  &nbsp;·&nbsp;
                  <span className="text-gray-400">
                    {data.totalSolved} problems solved
                  </span>
                </p>
              </div>
              <div className="sm:ml-auto">
                <a
                  href={`https://leetcode.com/${data.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-yellow-400 transition-colors"
                >
                  View profile ↗
                </a>
              </div>
            </div>

            {/* ── Stat Cards ───────────────────────────────────────── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Total Solved"
                value={data.totalSolved}
                total={data.totalQuestions}
                icon="⚡"
                accentClass="border-yellow-500/50"
                badgeClass="text-yellow-400 bg-yellow-400/10"
                delay={0}
              />
              <StatCard
                label="Easy"
                value={data.easySolved}
                total={data.easyTotal}
                icon="🟢"
                accentClass="border-green-500/50"
                badgeClass="text-green-400 bg-green-400/10"
                delay={80}
              />
              <StatCard
                label="Medium"
                value={data.mediumSolved}
                total={data.mediumTotal}
                icon="🟡"
                accentClass="border-yellow-400/50"
                badgeClass="text-yellow-300 bg-yellow-300/10"
                delay={160}
              />
              <StatCard
                label="Hard"
                value={data.hardSolved}
                total={data.hardTotal}
                icon="🔴"
                accentClass="border-red-500/50"
                badgeClass="text-red-400 bg-red-400/10"
                delay={240}
              />
            </div>

            {/* ── Charts Row ────────────────────────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in [animation-delay:300ms]">
              <div className="lg:col-span-1">
                <DifficultyPieChart
                  easy={data.easySolved}
                  medium={data.mediumSolved}
                  hard={data.hardSolved}
                />
              </div>
              <div className="lg:col-span-2">
                {data.topicTags.length > 0 ? (
                  <TopicBarChart tags={data.topicTags} />
                ) : (
                  <div className="rounded-2xl border border-gray-800 bg-[#0d1117] p-6 flex items-center justify-center h-full min-h-[200px]">
                    <p className="text-gray-500 text-sm">No topic data available yet.</p>
                  </div>
                )}
              </div>
            </div>

            {/* ── Submission Trend ─────────────────────────────────── */}
            <div className="animate-fade-in [animation-delay:350ms]">
              <SubmissionLineChart calendar={data.submissionCalendar} />
            </div>

            {/* ── AI Suggestions ───────────────────────────────────── */}
            <div className="animate-fade-in [animation-delay:400ms]">
              <SuggestionBox suggestions={suggestions} />
            </div>

            {/* ── Recent Submissions ───────────────────────────────── */}
            {data.recentSubmissions.length > 0 && (
              <section className="animate-fade-in [animation-delay:450ms]">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="text-green-400">✓</span> Recent Accepted Submissions
                </h2>
                <div className="rounded-2xl border border-gray-800 bg-[#0d1117] divide-y divide-gray-800 overflow-hidden shadow-lg">
                  {data.recentSubmissions.map((sub, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-800/40 transition-colors"
                    >
                      <span className="text-sm text-gray-200 font-medium truncate max-w-[60%]">
                        {sub.title}
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-400 font-medium">
                          {sub.statusDisplay}
                        </span>
                        <span className="text-xs text-gray-600 hidden sm:block">
                          {new Date(sub.timestamp).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ── Empty State ───────────────────────────────────────── */}
        {status === "idle" && (
          <div className="text-center py-24 animate-fade-in [animation-delay:200ms]">
            <div className="text-6xl mb-6">🧑‍💻</div>
            <p className="text-gray-400 text-lg font-medium">
              Enter your LeetCode username to get started
            </p>
            <p className="text-gray-600 text-sm mt-2">
              Charts, stats, and AI recommendations will appear here.
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="text-center py-8 border-t border-gray-800/50 mt-12">
        <p className="text-gray-700 text-xs">
          LeetCode Progress Analyzer · Built with Next.js 14, Chart.js & TailwindCSS
        </p>
      </footer>
    </div>
  );
}
