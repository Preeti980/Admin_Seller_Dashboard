import DashboardLayout from "@/components/layout/DashboardLayout";

const customers = [
  { id: "C-001", name: "Sarah Connor", email: "sarah@example.com", location: "New York, US", orders: 14, spent: 1820.5, joined: "Jan 2023", status: "VIP" },
  { id: "C-002", name: "Mike Tyson", email: "mike@example.com", location: "Las Vegas, US", orders: 8, spent: 940.0, joined: "Mar 2023", status: "Active" },
  { id: "C-003", name: "Emma Watson", email: "emma@example.com", location: "London, UK", orders: 22, spent: 3410.0, joined: "Nov 2022", status: "VIP" },
  { id: "C-004", name: "John Carter", email: "john@example.com", location: "Chicago, US", orders: 5, spent: 620.0, joined: "Jun 2023", status: "Active" },
  { id: "C-005", name: "Lisa Park", email: "lisa@example.com", location: "Seoul, KR", orders: 2, spent: 220.0, joined: "Apr 2024", status: "New" },
  { id: "C-006", name: "Tom Hardy", email: "tom@example.com", location: "Manchester, UK", orders: 11, spent: 1540.0, joined: "Aug 2023", status: "Active" },
  { id: "C-007", name: "Diana Prince", email: "diana@example.com", location: "Paris, FR", orders: 18, spent: 2780.0, joined: "Feb 2023", status: "VIP" },
  { id: "C-008", name: "Bruce Banner", email: "bruce@example.com", location: "Boston, US", orders: 1, spent: 299.0, joined: "Apr 2024", status: "New" },
];

const avatarColors = ["from-[#667eea] to-[#764ba2]", "from-[#f093fb] to-[#f5576c]", "from-[#4facfe] to-[#00f2fe]", "from-[#43e97b] to-[#38f9d7]", "from-[#fa709a] to-[#fee140]", "from-[#a18cd1] to-[#fbc2eb]", "from-[#fccb90] to-[#d57eeb]", "from-[#84fab0] to-[#8fd3f4]"];

const statusClass: Record<string, string> = { VIP: "pill-warning", Active: "pill-success", New: "pill-info" };

export default function CustomersPage() {
  return (
    <DashboardLayout activeHref="/customers">
      <div className="px-6 py-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
              <a href="/" className="text-accent">Home</a><span>›</span><span>Customers</span>
            </div>
            <h1 className="font-display text-[20px] font-bold text-white">Customers</h1>
            <p className="text-[13px] text-text-muted mt-0.5">Manage and analyze your customer base</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-sm">📥 Export</button>
            <button className="btn-sm btn-primary">+ Add Customer</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3.5 mb-5">
          {[
            { label: "Total Customers", value: "5,842", icon: "👥", change: "↑ 12.1%" },
            { label: "New This Month", value: "342", icon: "🆕", change: "↑ 5.6%" },
            { label: "VIP Members", value: "187", icon: "⭐", change: "↑ 3.2%" },
            { label: "Avg. Lifetime Value", value: "$386", icon: "💰", change: "↑ 7.8%" },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="w-9 h-9 rounded-[9px] bg-bg-card2 flex items-center justify-center text-lg mb-3">{s.icon}</div>
              <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
              <div className="text-[11.5px] text-status-green mt-1">{s.change}</div>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display text-sm font-semibold text-white">All Customers</div>
            <div className="flex gap-2">
              <input type="text" placeholder="Search customers…" className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-primary placeholder:text-text-muted outline-none focus:border-accent transition-colors w-52" />
              <select className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none">
                <option>All Statuses</option>
                <option>VIP</option>
                <option>Active</option>
                <option>New</option>
              </select>
            </div>
          </div>

          <table className="w-full">
            <thead>
              <tr>
                {["Customer", "Location", "Orders", "Total Spent", "Joined", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((c, idx) => (
                <tr key={c.id} className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.03] transition-colors">
                  <td className="px-2.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0`}>
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <div className="text-[13px] text-text-primary font-medium">{c.name}</div>
                        <div className="text-[11px] text-text-muted">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-2.5 py-3 text-[13px] text-text-muted">{c.location}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-primary font-medium">{c.orders}</td>
                  <td className="px-2.5 py-3 text-[13px] font-semibold text-text-primary">${c.spent.toFixed(2)}</td>
                  <td className="px-2.5 py-3 text-[12px] text-text-muted">{c.joined}</td>
                  <td className="px-2.5 py-3"><span className={`pill ${statusClass[c.status]}`}>{c.status}</span></td>
                  <td className="px-2.5 py-3">
                    <div className="flex gap-1">
                      <button className="btn-sm text-[11px] py-1 px-2">👁️ View</button>
                      <button className="btn-sm text-[11px] py-1 px-2">✉️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div className="text-[12px] text-text-muted">Showing 8 of 5,842 customers</div>
            <div className="flex gap-1">
              {["←", "1", "2", "3", "...", "730", "→"].map((p, i) => (
                <button key={i} className={`w-7 h-7 rounded-md text-[12px] flex items-center justify-center transition-all ${p === "1" ? "bg-accent text-white border border-accent" : "border border-border text-text-muted hover:border-accent hover:text-accent bg-bg-card2"}`}>{p}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
