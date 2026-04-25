"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Filler, Legend,
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Filler, Legend);

const gridColor = "rgba(42,48,69,0.8)";
const tickColor = "#7b8499";
const tooltipStyle = { backgroundColor: "#1c2333", borderColor: "#2a3045", borderWidth: 1, titleColor: "#e8eaf0", bodyColor: "#7b8499", padding: 10 };

export default function AnalyticsPage() {
  const conversionData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8"],
    datasets: [{
      label: "Conversion Rate (%)",
      data: [2.8, 3.1, 2.9, 3.5, 3.8, 3.4, 4.1, 3.9],
      borderColor: "#6c63ff", backgroundColor: "rgba(108,99,255,0.15)",
      fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: "#6c63ff",
    }],
  };

  const channelData = {
    labels: ["Organic", "Paid Ads", "Email", "Social", "Referral", "Direct"],
    datasets: [{
      data: [35, 25, 18, 12, 6, 4],
      backgroundColor: ["#6c63ff", "#4fd1c5", "#f6ad55", "#fc8181", "#63b3ed", "#48bb78"],
      borderWidth: 0,
    }],
  };

  const weeklyData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      { label: "Revenue", data: [9800, 12400, 11200, 15600, 18200, 21000, 16400], backgroundColor: "rgba(108,99,255,0.7)", borderRadius: 5 },
      { label: "Profit", data: [3200, 4100, 3700, 5200, 6100, 7000, 5400], backgroundColor: "rgba(79,209,197,0.7)", borderRadius: 5 },
    ],
  };

  const chartOpts = (yFmt?: (v: number | string) => string) => ({
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: tooltipStyle },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } } },
      y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 }, ...(yFmt ? { callback: yFmt } : {}) } },
    },
  });

  return (
    <DashboardLayout activeHref="/analytics">
      <div className="px-6 py-5">
        <div className="mb-5">
          <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
            <a href="/" className="text-accent">Home</a><span>›</span><span>Analytics</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-display text-[20px] font-bold text-white">Analytics</h1>
              <p className="text-[13px] text-text-muted mt-0.5">Deep dive into your store performance</p>
            </div>
            <div className="flex gap-2">
              <select className="bg-bg-card border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none">
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>This year</option>
              </select>
              <button className="btn-sm">📥 Export</button>
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-3.5 mb-5">
          {[
            { label: "Total Sessions", value: "48,291", change: "↑ 14.2%", up: true },
            { label: "Bounce Rate", value: "38.4%", change: "↓ 2.1%", up: false },
            { label: "Avg. Session Duration", value: "4m 32s", change: "↑ 0:22", up: true },
            { label: "Revenue per Visitor", value: "$1.74", change: "↑ 11.8%", up: true },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="text-[12px] text-text-muted mb-1.5">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white mb-1.5">{s.value}</div>
              <div className={`text-[11.5px] font-medium ${s.up ? "text-status-green" : "text-status-red"}`}>{s.change}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_280px] gap-3.5 mb-3.5">
          {/* Weekly revenue */}
          <div className="panel">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-display text-sm font-semibold text-white">Weekly Revenue vs Profit</div>
                <div className="text-[11.5px] text-text-muted mt-0.5">Current week breakdown</div>
              </div>
              <div className="flex gap-3 text-[12px] text-text-muted">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-accent inline-block" />Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-accent-teal inline-block" />Profit</span>
              </div>
            </div>
            <div className="relative h-[220px]">
              <Bar data={weeklyData} options={chartOpts((v) => "$" + (Number(v) / 1000).toFixed(0) + "K") as Parameters<typeof Bar>[0]["options"]} />
            </div>
          </div>

          {/* Traffic channels */}
          <div className="panel">
            <div className="font-display text-sm font-semibold text-white mb-3">Traffic Channels</div>
            <div className="relative h-[140px]">
              <Doughnut data={channelData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: tooltipStyle }, cutout: "65%" }} />
            </div>
            <div className="mt-3 space-y-1.5">
              {["Organic", "Paid Ads", "Email", "Social", "Referral", "Direct"].map((ch, i) => {
                const pcts = [35, 25, 18, 12, 6, 4];
                const colors = ["#6c63ff", "#4fd1c5", "#f6ad55", "#fc8181", "#63b3ed", "#48bb78"];
                return (
                  <div key={ch} className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 text-text-muted">
                      <span className="w-2 h-2 rounded-full inline-block" style={{ background: colors[i] }} />{ch}
                    </span>
                    <span className="font-medium text-text-primary">{pcts[i]}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Conversion rate */}
        <div className="panel">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="font-display text-sm font-semibold text-white">Conversion Rate Trend</div>
              <div className="text-[11.5px] text-text-muted mt-0.5">8-week rolling conversion rate</div>
            </div>
            <div className="text-[13px] font-semibold text-status-green">Avg: 3.6%</div>
          </div>
          <div className="relative h-[180px]">
            <Line data={conversionData} options={chartOpts((v) => Number(v).toFixed(1) + "%") as Parameters<typeof Line>[0]["options"]} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
