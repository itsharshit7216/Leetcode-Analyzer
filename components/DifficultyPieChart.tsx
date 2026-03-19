// components/DifficultyPieChart.tsx

"use client";

import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface DifficultyPieChartProps {
  easy: number;
  medium: number;
  hard: number;
}

export default function DifficultyPieChart({
  easy,
  medium,
  hard,
}: DifficultyPieChartProps) {
  const data = {
    labels: ["Easy", "Medium", "Hard"],
    datasets: [
      {
        data: [easy, medium, hard],
        backgroundColor: [
          "rgba(34, 197, 94, 0.85)",
          "rgba(234, 179, 8, 0.85)",
          "rgba(239, 68, 68, 0.85)",
        ],
        borderColor: [
          "rgba(34, 197, 94, 1)",
          "rgba(234, 179, 8, 1)",
          "rgba(239, 68, 68, 1)",
        ],
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: "68%",
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          color: "#9ca3af",
          padding: 16,
          font: { size: 12, family: "Inter, sans-serif" },
          usePointStyle: true,
          pointStyleWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: "#1f2937",
        borderColor: "#374151",
        borderWidth: 1,
        titleColor: "#f9fafb",
        bodyColor: "#d1d5db",
        padding: 12,
        callbacks: {
          label: (ctx: { parsed: number; label: string }) =>
            ` ${ctx.label}: ${ctx.parsed} problems`,
        },
      },
    },
  };

  return (
    <div className="rounded-2xl border border-gray-800 bg-[#0d1117] p-6 shadow-lg">
      <h3 className="text-base font-semibold text-white mb-6 flex items-center gap-2">
        <span className="text-yellow-400">◕</span> Difficulty Distribution
      </h3>
      <div className="max-w-[260px] mx-auto">
        <Doughnut data={data} options={options} />
      </div>
      {/* Centre legend */}
      <div className="mt-4 flex justify-center gap-6 text-xs text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green-500" /> Easy {easy}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-yellow-500" /> Med {medium}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" /> Hard {hard}
        </span>
      </div>
    </div>
  );
}
