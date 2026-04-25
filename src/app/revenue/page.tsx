import DashboardLayout from "@/components/layout/DashboardLayout";

export default function RevenuePage() {
  return (
    <DashboardLayout activeHref="/revenue">
      <div className="px-6 py-5">
        <div className="mb-5">
          <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
            <a href="/" className="text-accent">Home</a><span>›</span><span>Revenue</span>
          </div>
          <h1 className="font-display text-[20px] font-bold text-white">Revenue</h1>
          <p className="text-[13px] text-text-muted mt-0.5">Track earnings, payouts and financial performance</p>
        </div>

        <div className="grid grid-cols-3 gap-3.5 mb-5">
          {[
            { label: "Gross Revenue", value: "$84,320", sub: "This month", icon: "💵", up: true, change: "↑ 12.5%" },
            { label: "Net Revenue", value: "$71,672", sub: "After fees & returns", icon: "💳", up: true, change: "↑ 11.2%" },
            { label: "Pending Payout", value: "$6,240", sub: "Next payout Apr 22", icon: "⏳", up: null, change: "In 2 days" },
          ].map((s) => (
            <div key={s.label} className="kpi-card">
              <div className="w-9 h-9 rounded-[9px] bg-bg-card2 flex items-center justify-center text-lg mb-3">{s.icon}</div>
              <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
              <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
              <div className={`text-[11.5px] mt-1 ${s.up === true ? "text-status-green" : s.up === false ? "text-status-red" : "text-text-muted"}`}>{s.change}</div>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="font-display text-sm font-semibold text-white mb-4">Payout History</div>
          <table className="w-full">
            <thead>
              <tr>
                {["Payout ID", "Period", "Gross", "Fees", "Net Amount", "Date", "Status"].map((h) => (
                  <th key={h} className="text-[11.5px] text-text-muted font-medium text-left px-2.5 pb-2.5 border-b border-border">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { id: "#PAY-0042", period: "Apr 1–15", gross: "$8,420", fees: "$421", net: "$7,999", date: "Apr 16", status: "Completed" },
                { id: "#PAY-0041", period: "Mar 16–31", gross: "$7,840", fees: "$392", net: "$7,448", date: "Apr 1", status: "Completed" },
                { id: "#PAY-0040", period: "Mar 1–15", gross: "$9,120", fees: "$456", net: "$8,664", date: "Mar 16", status: "Completed" },
                { id: "#PAY-0039", period: "Feb 16–29", gross: "$6,290", fees: "$314", net: "$5,976", date: "Mar 1", status: "Completed" },
                { id: "#PAY-0038", period: "Feb 1–15", gross: "$7,100", fees: "$355", net: "$6,745", date: "Feb 16", status: "Completed" },
              ].map((p) => (
                <tr key={p.id} className="border-b border-border/50 last:border-b-0 hover:bg-accent/[0.03] transition-colors">
                  <td className="px-2.5 py-3 text-[13px] text-accent font-medium">{p.id}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-muted">{p.period}</td>
                  <td className="px-2.5 py-3 text-[13px] text-text-primary font-medium">{p.gross}</td>
                  <td className="px-2.5 py-3 text-[13px] text-status-red">{p.fees}</td>
                  <td className="px-2.5 py-3 text-[13px] text-status-green font-semibold">{p.net}</td>
                  <td className="px-2.5 py-3 text-[12px] text-text-muted">{p.date}</td>
                  <td className="px-2.5 py-3"><span className="pill pill-success">{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
