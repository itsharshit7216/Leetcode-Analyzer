// components/SuggestionBox.tsx

"use client";

import type { Suggestion } from "@/utils/suggestionEngine";

const typeStyles: Record<
  Suggestion["type"],
  { border: string; bg: string; title: string }
> = {
  success: {
    border: "border-green-500/40",
    bg: "bg-green-500/5",
    title: "text-green-400",
  },
  warning: {
    border: "border-yellow-500/40",
    bg: "bg-yellow-500/5",
    title: "text-yellow-400",
  },
  info: {
    border: "border-blue-500/40",
    bg: "bg-blue-500/5",
    title: "text-blue-400",
  },
  tip: {
    border: "border-purple-500/40",
    bg: "bg-purple-500/5",
    title: "text-purple-400",
  },
};

interface SuggestionBoxProps {
  suggestions: Suggestion[];
}

export default function SuggestionBox({ suggestions }: SuggestionBoxProps) {
  if (suggestions.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">🤖</span> AI Suggestions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((s, i) => {
          const style = typeStyles[s.type];
          return (
            <div
              key={i}
              className={`rounded-2xl border ${style.border} ${style.bg} p-5 transition-all duration-300 hover:scale-[1.01] animate-fade-in`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5 shrink-0">{s.icon}</span>
                <div>
                  <p className={`font-semibold text-sm ${style.title}`}>{s.title}</p>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">{s.body}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
