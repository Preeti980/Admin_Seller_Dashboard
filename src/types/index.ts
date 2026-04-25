export type OrderStatus = "Delivered" | "Shipped" | "Processing" | "Cancelled" | "Pending";

export interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: OrderStatus;
  date: string;
}

export interface Product {
  rank: number;
  emoji: string;
  name: string;
  revenue: number;
  stock: number;
  maxStock: number;
}

export interface KpiData {
  label: string;
  value: string;
  change: string;
  changeType: "up" | "down";
  icon: string;
  color: "blue" | "purple" | "green" | "amber";
}

export interface ActivityItem {
  icon: string;
  text: string;
  time: string;
  color: string;
  bg: string;
}

export interface NavItem {
  icon: string;
  label: string;
  badge?: string | number;
  badgeColor?: string;
  href: string;
}

export interface CategoryData {
  label: string;
  percentage: number;
  color: string;
}
