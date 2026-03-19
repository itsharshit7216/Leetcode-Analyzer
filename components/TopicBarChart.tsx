// components/TopicBarChart.tsx

"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  type TooltipItem,
} from "chart.js";
import type { TagProblemCount } from "@/lib/leetcodeApi";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface TopicBarChartProps {
  tags: TagProblemCount[];
}

export default function TopicBarChart({ tags }: TopicBarChartProps) {
  const top = tags.slice(0, 10);

  const data = {
    labels: top.map((t) => t.tagName),
    datasets: [
      {
        label: "Problems Solved",
        data: top.map((t) => t.problemsSolved),
        backgroundColor: top.map(
          (_, i) => `hsla(${220 + i * 14}, 80%, 60%, 0.75)`
        ),
        borderColor: top.map(
          (_, i) => `hsla(${220 + i * 14}, 80%, 60%, 1)`
        ),
        borderWidth: 1.5,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y" as const,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1f2937",
        borderColor: "#374151",
        borderWidth: 1,
        titleColor: "#f9fafb",
        bodyColor: "#d1d5db",
        padding: 12,
        callbacks: {
          label: (ctx: TooltipItem<"bar">) =>
            ` ${ctx.parsed.x ?? 0} solved`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(255,255,255,0.05)" },
        ticks: { color: "#6b7280", font: { size: 11 } },
        border: { color: "#374151" },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: "#9ca3af",
          font: { size: 11 },
        },
        border: { color: "#374151" },
      },
    },
  };

  return (
    <div className="rounded-2xl border border-gray-800 bg-[#0d1117] p-6 shadow-lg">
      <h3 className="text-base font-semibold text-white mb-6 flex items-center gap-2">
        <span className="text-purple-400">▦</span> Top Topics
      </h3>
      <div style={{ height: `${Math.max(top.length * 36, 200)}px` }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
