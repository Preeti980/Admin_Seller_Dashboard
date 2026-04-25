import DashboardLayout from "@/components/layout/DashboardLayout";

const shipments = [
  { id: "#SHP-9821", order: "#ORD-5820", customer: "Mike Tyson", carrier: "FedEx", tracking: "FX928471920", destination: "Las Vegas, US", eta: "Apr 21", status: "In Transit" },
  { id: "#SHP-9820", order: "#ORD-5816", customer: "Tom Hardy", carrier: "UPS", tracking: "1Z999AA10123456784", destination: "Manchester, UK", eta: "Apr 23", status: "In Transit" },
  { id: "#SHP-9819", order: "#ORD-5810", customer: "Bruce Banner", carrier: "DHL", tracking: "DHL9283746", destination: "Boston, US", eta: "Apr 20", status: "Out for Delivery" },
  { id: "#SHP-9818", order: "#ORD-5808", customer: "Diana Prince", carrier: "USPS", tracking: "9400111899223456789", destination: "Paris, FR", eta: "Apr 22", status: "In Transit" },
];

const statusClass: Record<string, string> = {
  "In Transit": "pill-info",
  "Out for Delivery": "pill-warning",
  "Delivered": "pill-success",
  "Exception": "pill-danger",
};

export default function ShippingPage() {
  return (
    <DashboardLayout activeHref="/shipping">
      <div className="px-6 py-5">
        <div className="mb-5">
          <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
            <a href="/" className="text-accent">Home</a><span>›</span><span>Shipping</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-display text-[20px] font-bold text-white">Shipping</h1>
              <p className="text-[13px] text-text-muted mt-0.5">Track shipments and manage delivery settings</p>
            </div>
            <div className="flex gap-2">
              <button className="btn-sm">⚙️ Shipping Rules</button>
              <button className="btn-sm btn-primary">+ Create Shipment</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3.5 mb-5">
          {[
            { label: "Active Shipments", value: "58", icon: "🚚" },
            { label: "Out for Delivery", value: "12", icon: "📦" },
            { label: "Delivered Today", value: "23", icon: "✅" },
            { label: "Exceptions", value: "2", icon: "⚠️" },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="w-9 h-9 rounded-[9px] bg-bg-card2 flex items-center justify-center text-lg mb-3">{s.icon}</div>
              <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="font-display text-sm font-semibold text-white mb-4">Active Shipments</div>
          <table className="w-full">
            <thead>
              <tr>
                {["Shipment ID", "Order", "Customer", "Carrier", "Tracking #", "Destination", "ETA", "Status"].map((h) => (
                  <th key={h} className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shipments.map((s) => (
                <tr key={s.id} className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.03] transition-colors">
                  <td className="px-2.5 py-3 text-[13px] text-accent font-medium">{s.id}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-muted">{s.order}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-primary">{s.customer}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-muted">{s.carrier}</td>
                  <td className="px-2.5 py-3 text-[12px] font-mono text-text-muted">{s.tracking}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-muted">{s.destination}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-primary font-medium">{s.eta}</td>
                  <td className="px-2.5 py-3"><span className={`pill ${statusClass[s.status]}`}>{s.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
