// components/StatCard.tsx

"use client";

import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: number | string;
  total?: number;
  icon: ReactNode;
  accentClass: string; // Tailwind border-color class e.g. "border-green-500"
  badgeClass: string; // Tailwind text + bg class e.g. "text-green-400 bg-green-400/10"
  delay?: number;
}

export default function StatCard({
  label,
  value,
  total,
  icon,
  accentClass,
  badgeClass,
  delay = 0,
}: StatCardProps) {
  const percentage =
    total && typeof value === "number" && total > 0
      ? Math.round((value / total) * 100)
      : null;

  return (
    <div
      className={`relative rounded-2xl border ${accentClass} bg-[#0d1117] p-5 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl animate-fade-in`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Gradient glow overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-10 bg-gradient-to-br from-white/5 to-transparent" />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400 tracking-wide uppercase">
            {label}
          </p>
          <p className="mt-2 text-4xl font-bold text-white tabular-nums">
            {value.toLocaleString()}
          </p>
          {total !== undefined && (
            <p className="mt-1 text-xs text-gray-500">
              of {total.toLocaleString()} total
            </p>
          )}
        </div>
        <div className={`rounded-xl p-3 text-2xl ${badgeClass}`}>{icon}</div>
      </div>

      {percentage !== null && (
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Completion</span>
            <span>{percentage}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-gray-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${accentClass.replace("border-", "bg-")}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
