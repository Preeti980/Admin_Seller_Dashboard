"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { categoryData } from "@/lib/data";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryDonut() {
  const data = {
    labels: categoryData.map((d) => d.label),
    datasets: [
      {
        data: categoryData.map((d) => d.percentage),
        backgroundColor: categoryData.map((d) => d.color),
        borderWidth: 0,
        hoverOffset: 4,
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
        callbacks: {
          label: (ctx: { parsed: number; label: string }) => ` ${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
    cutout: "68%",
  };

  return (
    <div className="panel">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-display text-sm font-semibold text-white">Sales by Category</div>
          <div className="text-[11.5px] text-text-muted mt-0.5">Revenue distribution</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Donut */}
        <div className="relative w-[120px] h-[120px] flex-shrink-0">
          <Doughnut data={data} options={options} />
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2 justify-center">
          {categoryData.map((cat) => (
            <div key={cat.label} className="flex items-center gap-2 text-[12.5px] text-text-primary">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: cat.color }}
              />
              <span className="flex-1">{cat.label}</span>
              <span className="font-semibold text-[13px] ml-2">{cat.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 border-t border-border pt-3 space-y-2">
        {[
          { label: "Avg. Order Value", value: "$56.74", color: "text-text-primary" },
          { label: "Return Rate", value: "4.2%", color: "text-status-amber" },
          { label: "Conversion Rate", value: "3.8%", color: "text-status-green" },
        ].map((stat) => (
          <div key={stat.label} className="flex items-center justify-between text-[13px]">
            <span className="text-text-muted">{stat.label}</span>
            <span className={`font-medium ${stat.color}`}>{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
