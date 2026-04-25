"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Filler,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { trafficChartData } from "@/lib/data";

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Filler, Tooltip);

export default function TrafficChart() {
  const data = {
    labels: trafficChartData.labels,
    datasets: [
      {
        label: "Visitors",
        data: trafficChartData.visitors,
        borderColor: "#6c63ff",
        backgroundColor: "rgba(108,99,255,0.12)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#6c63ff",
      },
      {
        label: "Page Views",
        data: trafficChartData.pageViews,
        borderColor: "#4fd1c5",
        backgroundColor: "rgba(79,209,197,0.08)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#4fd1c5",
        borderDash: [4, 3],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1c2333",
        borderColor: "#2a3045",
        borderWidth: 1,
        titleColor: "#e8eaf0",
        bodyColor: "#7b8499",
        padding: 8,
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(42,48,69,0.8)" },
        ticks: { color: "#7b8499", font: { size: 10 } },
      },
      y: {
        grid: { color: "rgba(42,48,69,0.8)" },
        ticks: {
          color: "#7b8499",
          font: { size: 10 },
          callback: (v: number | string) => {
            const n = Number(v);
            return n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);
          },
        },
      },
    },
  };

  return (
    <div className="panel">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-display text-sm font-semibold text-white">Visitor Traffic</div>
          <div className="text-[11.5px] text-text-muted mt-0.5">This week</div>
        </div>
        <button className="btn-sm text-xs">This Week</button>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-3">
        <span className="flex items-center gap-1.5 text-[12px] text-text-muted">
          <span className="w-2.5 h-2.5 rounded-sm bg-accent inline-block" />
          Visitors
        </span>
        <span className="flex items-center gap-1.5 text-[12px] text-text-muted">
          <span className="w-2.5 h-2.5 rounded-sm bg-accent-teal inline-block" />
          Page Views
        </span>
      </div>

      <div className="relative h-[155px]">
        <Line data={data} options={options as Parameters<typeof Line>[0]["options"]} />
      </div>

      {/* Mini stats */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="bg-bg-card2 rounded-lg p-2.5">
          <div className="text-[11px] text-text-muted mb-1">Page Views</div>
          <div className="font-display text-[18px] font-bold text-white">24,892</div>
          <div className="text-[11px] text-status-green mt-0.5">↑ 9.3%</div>
        </div>
        <div className="bg-bg-card2 rounded-lg p-2.5">
          <div className="text-[11px] text-text-muted mb-1">Unique Visitors</div>
          <div className="font-display text-[18px] font-bold text-white">8,341</div>
          <div className="text-[11px] text-status-green mt-0.5">↑ 6.7%</div>
        </div>
      </div>
    </div>
  );
}
