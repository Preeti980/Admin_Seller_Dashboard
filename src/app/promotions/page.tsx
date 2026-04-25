import DashboardLayout from "@/components/layout/DashboardLayout";

const promos = [
  { id: "PROMO-01", name: "Spring Sale 2024", code: "SPRING20", discount: "20% off", usage: "342 / 500", expires: "Apr 30, 2024", status: "Active" },
  { id: "PROMO-02", name: "Welcome Discount", code: "WELCOME10", discount: "$10 off", usage: "1,204 / ∞", expires: "Dec 31, 2024", status: "Active" },
  { id: "PROMO-03", name: "Flash Sale", code: "FLASH50", discount: "50% off", usage: "500 / 500", expires: "Apr 15, 2024", status: "Expired" },
  { id: "PROMO-04", name: "Free Shipping", code: "FREESHIP", discount: "Free shipping", usage: "88 / 200", expires: "May 15, 2024", status: "Active" },
  { id: "PROMO-05", name: "VIP Members", code: "VIP30", discount: "30% off", usage: "0 / 100", expires: "Jun 1, 2024", status: "Draft" },
];

export default function PromotionsPage() {
  return (
    <DashboardLayout activeHref="/promotions">
      <div className="px-6 py-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
              <a href="/" className="text-accent">Home</a><span>›</span><span>Promotions</span>
            </div>
            <h1 className="font-display text-[20px] font-bold text-white">Promotions</h1>
            <p className="text-[13px] text-text-muted mt-0.5">Manage discount codes and promotional campaigns</p>
          </div>
          <button className="btn-sm btn-primary">+ Create Promotion</button>
        </div>

        <div className="grid grid-cols-3 gap-3.5 mb-5">
          {[
            { label: "Active Promotions", value: "3", icon: "🏷️" },
            { label: "Total Redemptions", value: "2,134", icon: "🎟️" },
            { label: "Revenue from Promos", value: "$12,840", icon: "💰" },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="w-9 h-9 rounded-[9px] bg-bg-card2 flex items-center justify-center text-lg mb-3">{s.icon}</div>
              <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="font-display text-sm font-semibold text-white mb-4">All Promotions</div>
          <table className="w-full">
            <thead>
              <tr>
                {["Name", "Code", "Discount", "Usage", "Expires", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {promos.map((p) => (
                <tr key={p.id} className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.03] transition-colors">
                  <td className="px-2.5 py-3 text-[13px] text-text-primary font-medium">{p.name}</td>
                  <td className="px-2.5 py-3"><code className="text-[12px] font-mono bg-bg-card2 px-2 py-0.5 rounded text-accent-teal">{p.code}</code></td>
                  <td className="px-2.5 py-3 text-[13px] text-text-primary">{p.discount}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-muted">{p.usage}</td>
                  <td className="px-2.5 py-3 text-[12px] text-text-muted">{p.expires}</td>
                  <td className="px-2.5 py-3">
                    <span className={`pill ${p.status === "Active" ? "pill-success" : p.status === "Expired" ? "pill-danger" : "pill-neutral"}`}>{p.status}</span>
                  </td>
                  <td className="px-2.5 py-3">
                    <div className="flex gap-1">
                      <button className="btn-sm text-[11px] py-1 px-2">✏️ Edit</button>
                      <button className="btn-sm text-[11px] py-1 px-2 hover:border-status-red hover:text-status-red">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
