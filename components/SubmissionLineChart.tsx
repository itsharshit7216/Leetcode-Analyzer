// components/SubmissionLineChart.tsx

"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  type TooltipItem,
} from "chart.js";
import type { SubmissionCalendarEntry } from "@/lib/leetcodeApi";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface SubmissionLineChartProps {
  calendar: SubmissionCalendarEntry[];
}

function aggregateByWeek(
  entries: SubmissionCalendarEntry[]
): { label: string; count: number }[] {
  const weekMap = new Map<string, number>();

  for (const entry of entries) {
    const d = new Date(entry.date);
    // Get start of week (Monday)
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d);
    monday.setDate(diff);
    const key = monday.toISOString().split("T")[0];
    weekMap.set(key, (weekMap.get(key) ?? 0) + entry.count);
  }

  return Array.from(weekMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({
      label: new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      count,
    }));
}

export default function SubmissionLineChart({
  calendar,
}: SubmissionLineChartProps) {
  const weekly = aggregateByWeek(calendar);

  const data = {
    labels: weekly.map((w) => w.label),
    datasets: [
      {
        label: "Submissions",
        data: weekly.map((w) => w.count),
        borderColor: "rgba(250, 204, 21, 0.9)",
        backgroundColor: (ctx: { chart: { ctx: CanvasRenderingContext2D } }) => {
          const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, "rgba(250, 204, 21, 0.35)");
          gradient.addColorStop(1, "rgba(250, 204, 21, 0)");
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "rgba(250, 204, 21, 1)",
        pointBorderColor: "#0d1117",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2.5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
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
          label: (ctx: TooltipItem<"line">) =>
            ` ${ctx.parsed.y ?? 0} submissions`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: "#6b7280",
          font: { size: 10 },
          maxTicksLimit: 10,
          maxRotation: 30,
        },
        border: { color: "#374151" },
      },
      y: {
        grid: { color: "rgba(255,255,255,0.04)" },
        ticks: {
          color: "#6b7280",
          font: { size: 11 },
          stepSize: 1,
        },
        border: { color: "#374151" },
        beginAtZero: true,
      },
    },
  };

  if (weekly.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-800 bg-[#0d1117] p-6 shadow-lg flex items-center justify-center min-h-[200px]">
        <p className="text-gray-500 text-sm">No submission history available.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-800 bg-[#0d1117] p-6 shadow-lg">
      <h3 className="text-base font-semibold text-white mb-6 flex items-center gap-2">
        <span className="text-yellow-400">↗</span> Submission Trend{" "}
        <span className="text-gray-500 text-xs font-normal">(last 6 months, weekly)</span>
      </h3>
      <div style={{ height: "220px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
