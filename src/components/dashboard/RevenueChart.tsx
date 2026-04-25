"use client";

import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { revenueChartData } from "@/lib/data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

type Period = "Weekly" | "Monthly" | "Yearly";

export default function RevenueChart() {
  const [period, setPeriod] = useState<Period>("Monthly");

  const data = {
    labels: revenueChartData.labels,
    datasets: [
      {
        type: "bar" as const,
        label: "Revenue ($K)",
        data: revenueChartData.revenue,
        backgroundColor: "rgba(108,99,255,0.7)",
        borderRadius: 5,
        borderSkipped: false as const,
        yAxisID: "y",
      },
      {
        type: "line" as const,
        label: "Orders",
        data: revenueChartData.orders,
        borderColor: "#4fd1c5",
        backgroundColor: "rgba(79,209,197,0.12)",
        fill: true,
        tension: 0.4,
        pointRadius: 2,
        pointBackgroundColor: "#4fd1c5",
        yAxisID: "y1",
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
        padding: 10,
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(42,48,69,0.8)" },
        ticks: { color: "#7b8499", font: { size: 11 } },
      },
      y: {
        grid: { color: "rgba(42,48,69,0.8)" },
        ticks: {
          color: "#7b8499",
          font: { size: 11 },
          callback: (v: number | string) => `$${v}K`,
        },
        position: "left" as const,
      },
      y1: {
        display: false,
        position: "right" as const,
      },
    },
  };

  return (
    <div className="panel">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-display text-sm font-semibold text-white">Revenue Overview</div>
          <div className="text-[11.5px] text-text-muted mt-0.5">Monthly revenue &amp; orders for 2024</div>
        </div>
        <div className="flex gap-1.5">
          {(["Weekly", "Monthly", "Yearly"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium cursor-pointer border transition-all ${
                period === p
                  ? "bg-accent border-accent text-white"
                  : "bg-bg-card2 border-border text-text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-3">
        <span className="flex items-center gap-1.5 text-[12px] text-text-muted">
          <span className="w-2.5 h-2.5 rounded-sm bg-accent inline-block" />
          Revenue
        </span>
        <span className="flex items-center gap-1.5 text-[12px] text-text-muted">
          <span className="w-2.5 h-2.5 rounded-sm bg-accent-teal inline-block" />
          Orders
        </span>
      </div>

      <div className="relative h-[200px]">
       
        <Bar data={data as any} options={options as any} />
      </div>
    </div>
  );
}
