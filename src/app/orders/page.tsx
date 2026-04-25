import DashboardLayout from "@/components/layout/DashboardLayout";

const orders = [
  { id: "#ORD-5821", customer: "Sarah Connor", email: "sarah@example.com", product: "Wireless Headphones Pro", amount: 129.99, status: "Delivered", date: "Apr 19, 2024", payment: "Visa ****4242" },
  { id: "#ORD-5820", customer: "Mike Tyson", email: "mike@example.com", product: "Running Shoes Elite", amount: 89.5, status: "Shipped", date: "Apr 19, 2024", payment: "PayPal" },
  { id: "#ORD-5819", customer: "Emma Watson", email: "emma@example.com", product: "Yoga Mat Pro", amount: 45.0, status: "Processing", date: "Apr 18, 2024", payment: "Mastercard ****1234" },
  { id: "#ORD-5818", customer: "John Carter", email: "john@example.com", product: "Smart Watch X2", amount: 299.0, status: "Delivered", date: "Apr 18, 2024", payment: "Visa ****9876" },
  { id: "#ORD-5817", customer: "Lisa Park", email: "lisa@example.com", product: "Air Purifier 400", amount: 179.0, status: "Cancelled", date: "Apr 17, 2024", payment: "Stripe" },
  { id: "#ORD-5816", customer: "Tom Hardy", email: "tom@example.com", product: "Camping Tent XL", amount: 220.0, status: "Shipped", date: "Apr 17, 2024", payment: "Visa ****5555" },
  { id: "#ORD-5815", customer: "Diana Prince", email: "diana@example.com", product: "Bluetooth Speaker", amount: 59.0, status: "Delivered", date: "Apr 16, 2024", payment: "Apple Pay" },
  { id: "#ORD-5814", customer: "Bruce Banner", email: "bruce@example.com", product: "Smart Watch X2", amount: 299.0, status: "Processing", date: "Apr 16, 2024", payment: "Google Pay" },
];

const statusClass: Record<string, string> = {
  Delivered: "pill-success",
  Shipped: "pill-info",
  Processing: "pill-warning",
  Cancelled: "pill-danger",
};

export default function OrdersPage() {
  return (
    <DashboardLayout activeHref="/orders">
      <div className="px-6 py-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
              <a href="/" className="text-accent">Home</a><span>›</span><span>Orders</span>
            </div>
            <h1 className="font-display text-[20px] font-bold text-white">Orders</h1>
            <p className="text-[13px] text-text-muted mt-0.5">Track and manage all customer orders</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-sm">📥 Export Orders</button>
            <button className="btn-sm btn-primary">+ Manual Order</button>
          </div>
        </div>

        {/* Status summary */}
        <div className="grid grid-cols-4 gap-3.5 mb-5">
          {[
            { label: "Total Orders", value: "1,486", icon: "🛍️", change: "↑ 8.2%", up: true },
            { label: "Delivered", value: "1,102", icon: "✅", change: "74.1%", up: true },
            { label: "Processing / Shipped", value: "326", icon: "🚚", change: "21.9%", up: null },
            { label: "Cancelled", value: "58", icon: "❌", change: "3.9%", up: false },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="w-9 h-9 rounded-[9px] bg-bg-card2 flex items-center justify-center text-lg mb-3">{s.icon}</div>
              <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
              {s.up !== null && (
                <div className={`text-[11.5px] mt-1 font-medium ${s.up ? "text-status-green" : "text-status-red"}`}>{s.change}</div>
              )}
              {s.up === null && <div className="text-[11.5px] mt-1 text-text-muted">{s.change}</div>}
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display text-sm font-semibold text-white">All Orders</div>
            <div className="flex gap-2">
              <input type="text" placeholder="Search orders…" className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-primary placeholder:text-text-muted outline-none focus:border-accent transition-colors w-48" />
              <select className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none">
                <option>All Statuses</option>
                <option>Delivered</option>
                <option>Shipped</option>
                <option>Processing</option>
                <option>Cancelled</option>
              </select>
              <input type="date" className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none focus:border-accent" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  {["Order ID", "Customer", "Product", "Amount", "Payment", "Status", "Date", "Actions"].map((h) => (
                    <th key={h} className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.03] transition-colors">
                    <td className="px-2.5 py-3 text-[13px] text-accent font-medium">{o.id}</td>
                    <td className="px-2.5 py-3">
                      <div className="text-[13px] text-text-primary">{o.customer}</div>
                      <div className="text-[11px] text-text-muted">{o.email}</div>
                    </td>
                    <td className="px-2.5 py-3 text-[13px] text-text-muted max-w-[130px] truncate">{o.product}</td>
                    <td className="px-2.5 py-3 text-[13px] font-semibold text-text-primary">${o.amount.toFixed(2)}</td>
                    <td className="px-2.5 py-3 text-[12px] text-text-muted">{o.payment}</td>
                    <td className="px-2.5 py-3"><span className={`pill ${statusClass[o.status]}`}>{o.status}</span></td>
                    <td className="px-2.5 py-3 text-[12px] text-text-muted whitespace-nowrap">{o.date}</td>
                    <td className="px-2.5 py-3">
                      <div className="flex gap-1">
                        <button className="btn-sm text-[11px] py-1 px-2">👁️ View</button>
                        <button className="btn-sm text-[11px] py-1 px-2">✏️ Edit</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="text-[12px] text-text-muted">Showing 8 of 1,486 orders</div>
            <div className="flex gap-1">
              {["←", "1", "2", "3", "...", "186", "→"].map((p, i) => (
                <button key={i} className={`w-7 h-7 rounded-md text-[12px] flex items-center justify-center transition-all ${p === "1" ? "bg-accent text-white border border-accent" : "border border-border text-text-muted hover:border-accent hover:text-accent bg-bg-card2"}`}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
