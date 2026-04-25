import { clsx, type ClassValue } from "clsx";
import type { OrderStatus } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatRevenue(amount: number): string {
  if (amount >= 1000) {
    return "$" + (amount / 1000).toFixed(1) + "K";
  }
  return "$" + amount.toLocaleString();
}

export function getStatusPillClass(status: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    Delivered: "pill-success",
    Shipped: "pill-info",
    Processing: "pill-warning",
    Cancelled: "pill-danger",
    Pending: "pill-neutral",
  };
  return map[status] ?? "pill-neutral";
}

export function getStockColor(stock: number, maxStock: number): string {
  const pct = stock / maxStock;
  if (pct < 0.15) return "bg-status-red";
  if (pct < 0.35) return "bg-status-amber";
  return "bg-status-green";
}

export function getStockTextColor(stock: number, maxStock: number): string {
  const pct = stock / maxStock;
  if (pct < 0.15) return "text-status-red";
  if (pct < 0.35) return "text-status-amber";
  return "text-status-green";
}
