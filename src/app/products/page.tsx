import DashboardLayout from "@/components/layout/DashboardLayout";

const products = [
  { id: "P-001", emoji: "🎧", name: "Wireless Headphones Pro", category: "Electronics", price: 129.99, stock: 8, sold: 342, status: "Active" },
  { id: "P-002", emoji: "⌚", name: "Smart Watch X2", category: "Electronics", price: 299.0, stock: 22, sold: 128, status: "Active" },
  { id: "P-003", emoji: "👟", name: "Running Shoes Elite", category: "Sports", price: 89.5, stock: 67, sold: 210, status: "Active" },
  { id: "P-004", emoji: "🌬️", name: "Air Purifier 400", category: "Home & Garden", price: 179.0, stock: 45, sold: 95, status: "Active" },
  { id: "P-005", emoji: "🧘", name: "Yoga Mat Pro Series", category: "Sports", price: 45.0, stock: 88, sold: 185, status: "Active" },
  { id: "P-006", emoji: "🔊", name: "Bluetooth Speaker Max", category: "Electronics", price: 59.0, stock: 0, sold: 312, status: "Out of Stock" },
  { id: "P-007", emoji: "⛺", name: "Camping Tent XL", category: "Sports", price: 220.0, stock: 14, sold: 54, status: "Active" },
  { id: "P-008", emoji: "🪴", name: "Smart Plant Pot", category: "Home & Garden", price: 34.99, stock: 120, sold: 76, status: "Draft" },
];

export default function ProductsPage() {
  return (
    <DashboardLayout activeHref="/products">
      <div className="px-6 py-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
              <a href="/" className="text-accent">Home</a>
              <span>›</span>
              <span>Products</span>
            </div>
            <h1 className="font-display text-[20px] font-bold text-white">Products</h1>
            <p className="text-[13px] text-text-muted mt-0.5">Manage your product catalog</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-sm">📥 Import CSV</button>
            <button className="btn-sm btn-primary">+ Add Product</button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-3.5 mb-5">
          {[
            { label: "Total Products", value: "248", icon: "📦", color: "bg-accent/15" },
            { label: "Active Listings", value: "231", icon: "✅", color: "bg-status-green/15" },
            { label: "Out of Stock", value: "12", icon: "⚠️", color: "bg-status-red/15" },
            { label: "Draft Products", value: "5", icon: "📝", color: "bg-status-amber/15" },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className={`w-9 h-9 rounded-[9px] flex items-center justify-center text-lg mb-3 ${s.color}`}>
                {s.icon}
              </div>
              <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="panel">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display text-sm font-semibold text-white">All Products</div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search products…"
                className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-primary placeholder:text-text-muted outline-none focus:border-accent transition-colors w-52"
              />
              <select className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none focus:border-accent transition-colors">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Sports</option>
                <option>Home & Garden</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  {["Product", "Category", "Price", "Stock", "Sold", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.03] transition-colors">
                    <td className="px-2.5 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-bg-card2 flex items-center justify-center text-lg flex-shrink-0">{p.emoji}</div>
                        <div>
                          <div className="text-[13px] text-text-primary font-medium">{p.name}</div>
                          <div className="text-[11px] text-text-muted">{p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-2.5 py-3 text-[13px] text-text-muted">{p.category}</td>
                    <td className="px-2.5 py-3 text-[13px] font-semibold text-text-primary">${p.price.toFixed(2)}</td>
                    <td className="px-2.5 py-3">
                      <span className={`text-[13px] font-medium ${p.stock === 0 ? "text-status-red" : p.stock < 15 ? "text-status-amber" : "text-status-green"}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-2.5 py-3 text-[13px] text-text-muted">{p.sold}</td>
                    <td className="px-2.5 py-3">
                      <span className={`pill ${p.status === "Active" ? "pill-success" : p.status === "Out of Stock" ? "pill-danger" : "pill-neutral"}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-2.5 py-3">
                      <div className="flex gap-1.5">
                        <button className="btn-sm text-[11px] py-1 px-2">✏️ Edit</button>
                        <button className="btn-sm text-[11px] py-1 px-2 hover:border-status-red hover:text-status-red">🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="text-[12px] text-text-muted">Showing 8 of 248 products</div>
            <div className="flex gap-1">
              {["←", "1", "2", "3", "...", "31", "→"].map((p, i) => (
                <button key={i} className={`w-7 h-7 rounded-md text-[12px] flex items-center justify-center transition-all ${p === "1" ? "bg-accent text-white border border-accent" : "border border-border text-text-muted hover:border-accent hover:text-accent bg-bg-card2"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
