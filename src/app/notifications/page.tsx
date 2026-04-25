import DashboardLayout from "@/components/layout/DashboardLayout";

const notifications = [
  { icon: "🛍️", title: "New order received", desc: "Order #ORD-5822 from Alice Johnson — $189.00", time: "Just now", read: false, type: "order" },
  { icon: "✅", title: "Order delivered", desc: "Order #ORD-5821 was successfully delivered to Sarah Connor", time: "5 min ago", read: false, type: "delivery" },
  { icon: "⭐", title: "New 5-star review", desc: "Emma Watson left a 5-star review for Yoga Mat Pro", time: "1 hour ago", read: false, type: "review" },
  { icon: "⚠️", title: "Low stock alert", desc: "Wireless Headphones Pro is down to 8 units", time: "3 hours ago", read: true, type: "alert" },
  { icon: "💰", title: "Payout processed", desc: "Your payout of $7,999.00 has been sent to your bank", time: "6 hours ago", read: true, type: "payout" },
  { icon: "🏷️", title: "Promotion expiring soon", desc: "SPRING20 promotion expires in 3 days", time: "Yesterday", read: true, type: "promo" },
  { icon: "👤", title: "New VIP customer", desc: "Emma Watson has reached VIP status", time: "Yesterday", read: true, type: "customer" },
  { icon: "📦", title: "Stock refilled", desc: "Running Shoes Elite has been restocked (150 units)", time: "2 days ago", read: true, type: "stock" },
];

const typeBg: Record<string, string> = {
  order: "bg-accent/15", delivery: "bg-status-green/15", review: "bg-status-amber/15",
  alert: "bg-status-red/15", payout: "bg-status-green/15", promo: "bg-accent-teal/15",
  customer: "bg-accent/15", stock: "bg-status-blue/15",
};

export default function NotificationsPage() {
  return (
    <DashboardLayout activeHref="/notifications">
      <div className="px-6 py-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
              <a href="/" className="text-accent">Home</a><span>›</span><span>Notifications</span>
            </div>
            <h1 className="font-display text-[20px] font-bold text-white">Notifications</h1>
            <p className="text-[13px] text-text-muted mt-0.5">Stay up to date with your store activity</p>
          </div>
          <button className="btn-sm">✓ Mark All Read</button>
        </div>

        <div className="panel">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display text-sm font-semibold text-white">
              All Notifications
              <span className="ml-2 text-[10px] font-semibold bg-status-red text-white px-1.5 py-0.5 rounded-full">3 new</span>
            </div>
            <div className="flex gap-2">
              <button className="btn-sm text-[11px]">All</button>
              <button className="btn-sm text-[11px]">Unread</button>
            </div>
          </div>

          <div className="space-y-0">
            {notifications.map((n, i) => (
              <div key={i} className={`flex gap-3 py-3.5 border-b border-border/50 last:border-b-0 transition-colors hover:bg-accent/[0.03] ${!n.read ? "bg-accent/[0.04]" : ""}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0 mt-0.5 ${typeBg[n.type]}`}>
                  {n.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className={`text-[13px] font-medium ${!n.read ? "text-white" : "text-text-primary"}`}>{n.title}</div>
                      <div className="text-[12px] text-text-muted mt-0.5 leading-relaxed">{n.desc}</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-[11px] text-text-muted whitespace-nowrap">{n.time}</span>
                      {!n.read && <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
