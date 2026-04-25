import type { Order, Product, KpiData, ActivityItem, NavItem, CategoryData } from "@/types";

export const navItems: NavItem[] = [
  { icon: "📊", label: "Dashboard", href: "/" },
  { icon: "📦", label: "Products", href: "/products" },
  { icon: "🛍️", label: "Orders", href: "/orders", badge: 12 },
  { icon: "👥", label: "Customers", href: "/customers" },
];

export const navItemsCommerce: NavItem[] = [
  { icon: "📈", label: "Analytics", href: "/analytics" },
  { icon: "💰", label: "Revenue", href: "/revenue" },
  { icon: "🏷️", label: "Promotions", href: "/promotions" },
  { icon: "⭐", label: "Reviews", href: "/reviews", badge: 4, badgeColor: "amber" },
];

export const navItemsManage: NavItem[] = [
  { icon: "🏬", label: "Store Settings", href: "/settings/store" },
  { icon: "🚚", label: "Shipping", href: "/shipping" },
  { icon: "🔔", label: "Notifications", href: "/notifications" },
  { icon: "⚙️", label: "Settings", href: "/settings" },
];

export const kpiData: KpiData[] = [
  { label: "Total Revenue", value: "$84,320", change: "↑ 12.5% vs last month", changeType: "up", icon: "💵", color: "blue" },
  { label: "Total Orders", value: "1,486", change: "↑ 8.2% vs last month", changeType: "up", icon: "🛍️", color: "purple" },
  { label: "New Customers", value: "342", change: "↑ 5.6% vs last month", changeType: "up", icon: "👥", color: "green" },
  { label: "Pending Shipments", value: "58", change: "↓ 3.1% vs last month", changeType: "down", icon: "📦", color: "amber" },
];

export const recentOrders: Order[] = [
  { id: "#ORD-5821", customer: "Sarah Connor", product: "Wireless Headphones Pro", amount: 129.99, status: "Delivered", date: "Apr 19" },
  { id: "#ORD-5820", customer: "Mike Tyson", product: "Running Shoes Elite", amount: 89.5, status: "Shipped", date: "Apr 19" },
  { id: "#ORD-5819", customer: "Emma Watson", product: "Yoga Mat Pro", amount: 45.0, status: "Processing", date: "Apr 18" },
  { id: "#ORD-5818", customer: "John Carter", product: "Smart Watch X2", amount: 299.0, status: "Delivered", date: "Apr 18" },
  { id: "#ORD-5817", customer: "Lisa Park", product: "Air Purifier 400", amount: 179.0, status: "Cancelled", date: "Apr 17" },
  { id: "#ORD-5816", customer: "Tom Hardy", product: "Camping Tent XL", amount: 220.0, status: "Shipped", date: "Apr 17" },
  { id: "#ORD-5815", customer: "Diana Prince", product: "Bluetooth Speaker", amount: 59.0, status: "Delivered", date: "Apr 16" },
  { id: "#ORD-5814", customer: "Bruce Banner", product: "Smart Watch X2", amount: 299.0, status: "Processing", date: "Apr 16" },
];

export const topProducts: Product[] = [
  { rank: 1, emoji: "🎧", name: "Wireless Headphones Pro", revenue: 12840, stock: 8, maxStock: 100 },
  { rank: 2, emoji: "⌚", name: "Smart Watch X2", revenue: 9570, stock: 22, maxStock: 100 },
  { rank: 3, emoji: "👟", name: "Running Shoes Elite", revenue: 7230, stock: 67, maxStock: 100 },
  { rank: 4, emoji: "🌬️", name: "Air Purifier 400", revenue: 6110, stock: 45, maxStock: 100 },
  { rank: 5, emoji: "🧘", name: "Yoga Mat Pro Series", revenue: 4890, stock: 88, maxStock: 100 },
];

export const activityItems: ActivityItem[] = [
  { icon: "✓", text: "Order #ORD-5821 delivered successfully", time: "2 minutes ago", color: "text-status-green", bg: "bg-status-green/10" },
  { icon: "🚚", text: "New order from Emma Watson — $45.00", time: "14 minutes ago", color: "text-status-blue", bg: "bg-status-blue/10" },
  { icon: "⭐", text: "New 5-star review for Smart Watch X2", time: "1 hour ago", color: "text-status-amber", bg: "bg-status-amber/10" },
  { icon: "⚠", text: "Low stock alert — Wireless Headphones (8 left)", time: "3 hours ago", color: "text-status-red", bg: "bg-status-red/10" },
  { icon: "👤", text: "New customer registered — Tom Hardy", time: "5 hours ago", color: "text-accent", bg: "bg-accent/10" },
  { icon: "💰", text: "Payout of $4,320.00 processed successfully", time: "8 hours ago", color: "text-status-green", bg: "bg-status-green/10" },
];

export const categoryData: CategoryData[] = [
  { label: "Electronics", percentage: 34, color: "#6c63ff" },
  { label: "Clothing", percentage: 28, color: "#4fd1c5" },
  { label: "Home & Garden", percentage: 18, color: "#f6ad55" },
  { label: "Sports", percentage: 12, color: "#fc8181" },
  { label: "Other", percentage: 8, color: "#63b3ed" },
];

export const revenueChartData = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  revenue: [52, 61, 58, 74, 68, 83, 79, 91, 84, 96, 88, 104],
  orders: [820, 940, 880, 1120, 1050, 1280, 1190, 1380, 1280, 1440, 1320, 1560],
};

export const trafficChartData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  visitors: [1240, 1580, 1390, 1820, 2100, 2480, 1960],
  pageViews: [3100, 3950, 3480, 4550, 5250, 6200, 4900],
};

export const performanceMetrics = [
  { label: "Customer Satisfaction", value: 94.2, display: "94.2%", color: "from-status-green to-accent-teal" },
  { label: "On-time Delivery", value: 87.5, display: "87.5%", color: "from-status-blue to-accent" },
  { label: "Product Rating", value: 96, display: "4.8 / 5.0", color: "from-status-amber to-status-red" },
  { label: "Repeat Purchase Rate", value: 62.1, display: "62.1%", color: "from-accent to-purple-400" },
];
