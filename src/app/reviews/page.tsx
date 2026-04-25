import DashboardLayout from "@/components/layout/DashboardLayout";

const reviews = [
  { id: 1, customer: "Sarah Connor", product: "Wireless Headphones Pro", rating: 5, comment: "Absolutely amazing sound quality. Best headphones I've ever owned!", date: "Apr 18, 2024", status: "Published" },
  { id: 2, customer: "Mike Tyson", product: "Running Shoes Elite", rating: 4, comment: "Great fit and comfort. Took a little while to break in but worth it.", date: "Apr 17, 2024", status: "Published" },
  { id: 3, customer: "Emma Watson", product: "Yoga Mat Pro", rating: 5, comment: "Perfect thickness and grip. Highly recommend for daily practice.", date: "Apr 16, 2024", status: "Published" },
  { id: 4, customer: "John Carter", product: "Smart Watch X2", rating: 3, comment: "Good watch but battery life could be better. 2–3 days is a bit short.", date: "Apr 15, 2024", status: "Pending" },
  { id: 5, customer: "Lisa Park", product: "Air Purifier 400", rating: 2, comment: "Stopped working after 2 weeks. Very disappointed with the quality.", date: "Apr 14, 2024", status: "Flagged" },
  { id: 6, customer: "Tom Hardy", product: "Camping Tent XL", rating: 5, comment: "Sturdy, easy to set up, and waterproof. Used it in heavy rain — no leaks!", date: "Apr 13, 2024", status: "Published" },
];

const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);
const starColor = (n: number) => n >= 4 ? "text-status-amber" : n === 3 ? "text-status-amber/60" : "text-status-red";

export default function ReviewsPage() {
  return (
    <DashboardLayout activeHref="/reviews">
      <div className="px-6 py-5">
        <div className="flex items-end justify-between mb-5">
          <div>
            <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
              <a href="/" className="text-accent">Home</a><span>›</span><span>Reviews</span>
            </div>
            <h1 className="font-display text-[20px] font-bold text-white">Reviews</h1>
            <p className="text-[13px] text-text-muted mt-0.5">Monitor and respond to customer reviews</p>
          </div>
          <button className="btn-sm">📥 Export Reviews</button>
        </div>

        <div className="grid grid-cols-[280px_1fr] gap-3.5 mb-5">
          {/* Rating summary */}
          <div className="panel">
            <div className="font-display text-sm font-semibold text-white mb-4">Overall Rating</div>
            <div className="text-center mb-4">
              <div className="font-display text-5xl font-bold text-white">4.8</div>
              <div className="text-status-amber text-xl mt-1">★★★★★</div>
              <div className="text-[12px] text-text-muted mt-1">Based on 2,341 reviews</div>
            </div>
            <div className="space-y-2">
              {[
                { stars: 5, pct: 72 }, { stars: 4, pct: 18 }, { stars: 3, pct: 6 }, { stars: 2, pct: 2 }, { stars: 1, pct: 2 },
              ].map((r) => (
                <div key={r.stars} className="flex items-center gap-2 text-[12px]">
                  <span className="text-text-muted w-4">{r.stars}★</span>
                  <div className="flex-1 h-1.5 bg-border rounded-sm overflow-hidden">
                    <div className="h-full bg-status-amber rounded-sm" style={{ width: `${r.pct}%` }} />
                  </div>
                  <span className="text-text-muted w-7 text-right">{r.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Reviews", value: "2,341", icon: "⭐", change: "↑ 23 this week" },
              { label: "Response Rate", value: "94.2%", icon: "💬", change: "↑ 2.1%" },
              { label: "Pending Review", value: "4", icon: "⏳", change: "Needs attention" },
            ].map((s) => (
              <div key={s.label} className="kpi-card">
                <div className="w-9 h-9 rounded-[9px] bg-bg-card2 flex items-center justify-center text-lg mb-3">{s.icon}</div>
                <div className="text-[12px] text-text-muted mb-1">{s.label}</div>
                <div className="font-display text-[22px] font-bold text-white">{s.value}</div>
                <div className="text-[11px] text-text-muted mt-1">{s.change}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="flex items-center justify-between mb-4">
            <div className="font-display text-sm font-semibold text-white">All Reviews</div>
            <div className="flex gap-2">
              <select className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none">
                <option>All Ratings</option>
                <option>5 Stars</option>
                <option>4 Stars</option>
                <option>3 Stars</option>
                <option>1-2 Stars</option>
              </select>
              <select className="bg-bg-primary border border-border rounded-lg py-1.5 px-3 text-[13px] text-text-muted outline-none">
                <option>All Statuses</option>
                <option>Published</option>
                <option>Pending</option>
                <option>Flagged</option>
              </select>
            </div>
          </div>

          <div className="space-y-0">
            {reviews.map((r) => (
              <div key={r.id} className="py-4 border-b border-border/50 last:border-b-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-[13px] font-medium text-text-primary">{r.customer}</span>
                      <span className={`text-sm tracking-wider ${starColor(r.rating)}`}>{stars(r.rating)}</span>
                      <span className="text-[11px] text-text-muted">{r.date}</span>
                      <span className={`pill ${r.status === "Published" ? "pill-success" : r.status === "Pending" ? "pill-warning" : "pill-danger"}`}>{r.status}</span>
                    </div>
                    <div className="text-[12px] text-accent mb-1">re: {r.product}</div>
                    <div className="text-[13px] text-text-muted leading-relaxed">{r.comment}</div>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <button className="btn-sm text-[11px] py-1 px-2">💬 Reply</button>
                    {r.status === "Pending" && <button className="btn-sm btn-primary text-[11px] py-1 px-2">✓ Approve</button>}
                    {r.status === "Flagged" && <button className="btn-sm text-[11px] py-1 px-2 hover:border-status-red hover:text-status-red">🗑️ Remove</button>}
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
