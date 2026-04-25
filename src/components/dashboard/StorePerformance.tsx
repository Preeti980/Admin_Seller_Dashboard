import { performanceMetrics } from "@/lib/data";

const quickActions = [
  { label: "📦 Add Stock", primary: false },
  { label: "🏷️ New Sale", primary: false },
  { label: "📊 Reports", primary: false },
  { label: "+ New Product", primary: true },
];

export default function StorePerformance() {
  return (
    <div className="panel">
      <div className="font-display text-sm font-semibold text-white mb-4">Store Performance</div>

      {/* Performance bars */}
      <div className="space-y-3">
        {performanceMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex justify-between text-[12.5px] mb-1.5">
              <span className="text-text-muted">{metric.label}</span>
              <span className="font-semibold text-white">{metric.display}</span>
            </div>
            <div className="h-1.5 rounded-sm bg-border overflow-hidden">
              <div
                className={`h-full rounded-sm bg-gradient-to-r ${metric.color} transition-all duration-700`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-border mt-5 pt-4">
        <div className="font-display text-[13px] font-semibold text-white mb-3">Quick Actions</div>
        <div className="grid grid-cols-2 gap-1.5">
          {quickActions.map((action) => (
            <button
              key={action.label}
              className={`btn-sm text-[12px] py-1.5 ${action.primary ? "btn-primary" : ""}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="border-t border-border mt-4 pt-4 space-y-2">
        {[
          { label: "Total Products", value: "248" },
          { label: "Active Listings", value: "231" },
          { label: "Store Rating", value: "4.9 ⭐" },
          { label: "Seller Level", value: "🥇 Gold" },
        ].map((s) => (
          <div key={s.label} className="flex justify-between text-[13px]">
            <span className="text-text-muted">{s.label}</span>
            <span className="font-medium text-white">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
