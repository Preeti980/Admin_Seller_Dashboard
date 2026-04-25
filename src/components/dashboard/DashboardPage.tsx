import { kpiData } from "@/lib/data";
import KpiCard from "./KpiCard";
import RevenueChart from "./RevenueChart";
import CategoryDonut from "./CategoryDonut";
import OrdersTable from "./OrdersTable";
import TopProducts from "./TopProducts";
import ActivityFeed from "./ActivityFeed";
import TrafficChart from "./TrafficChart";
import StorePerformance from "./StorePerformance";
import PageHeader from "./PageHeader";

export default function DashboardPage() {
  return (
    <div className="px-6 py-5">
      <PageHeader
        title="Seller Dashboard"
        subtitle="Welcome back, Priti ! Here's what's happening with your store today."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dashboard" }]}
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-3.5 mb-5">
        {kpiData.map((card) => (
          <KpiCard key={card.label} card={card} />
        ))}
      </div>

      {/* Revenue + Donut */}
      <div className="grid grid-cols-[1fr_320px] gap-3.5 mb-3.5">
        <RevenueChart />
        <CategoryDonut />
      </div>

      {/* Orders + Top Products */}
      <div className="grid grid-cols-[1fr_300px] gap-3.5 mb-3.5">
        <OrdersTable />
        <TopProducts />
      </div>

      {/* Activity + Traffic + Performance */}
      <div className="grid grid-cols-3 gap-3.5">
        <ActivityFeed />
        <TrafficChart />
        <StorePerformance />
      </div>
    </div>
  );
}
