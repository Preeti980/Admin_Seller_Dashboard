"use client";

import { useState } from "react";
import { recentOrders } from "@/lib/data";
import { formatCurrency, getStatusPillClass } from "@/lib/utils";
import type { OrderStatus } from "@/types";

const tabs: { label: string; filter: OrderStatus | "All" }[] = [
  { label: "All Orders", filter: "All" },
  { label: "Pending", filter: "Pending" },
  { label: "Shipped", filter: "Shipped" },
  { label: "Cancelled", filter: "Cancelled" },
];

export default function OrdersTable() {
  const [activeTab, setActiveTab] = useState<OrderStatus | "All">("All");

  const filtered =
    activeTab === "All"
      ? recentOrders
      : recentOrders.filter((o) => o.status === activeTab);

  return (
    <div className="panel">
      <div className="flex items-center justify-between mb-3">
        <div className="font-display text-sm font-semibold text-white">Recent Orders</div>
        <button className="btn-sm text-xs">View All →</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-border mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(tab.filter)}
            className={`px-3.5 py-2 text-[12.5px] cursor-pointer border-b-2 -mb-px transition-all ${
              activeTab === tab.filter
                ? "text-accent border-accent"
                : "text-text-muted border-transparent hover:text-text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {["Order ID", "Customer", "Product", "Amount", "Status", "Date"].map((h) => (
                <th
                  key={h}
                  className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.04] transition-colors"
              >
                <td className="px-2.5 py-2.5 text-[13px] text-accent font-medium">{order.id}</td>
                <td className="px-2.5 py-2.5 text-[13px] text-text-primary">{order.customer}</td>
                <td className="px-2.5 py-2.5 text-[13px] text-text-muted max-w-[140px] truncate">
                  {order.product}
                </td>
                <td className="px-2.5 py-2.5 text-[13px] text-text-primary font-semibold">
                  {formatCurrency(order.amount)}
                </td>
                <td className="px-2.5 py-2.5">
                  <span className={`pill ${getStatusPillClass(order.status)}`}>{order.status}</span>
                </td>
                <td className="px-2.5 py-2.5 text-[13px] text-text-muted">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center text-text-muted text-sm py-8">No orders found</div>
        )}
      </div>
    </div>
  );
}
