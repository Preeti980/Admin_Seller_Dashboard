import { activityItems } from "@/lib/data";

export default function ActivityFeed() {
  return (
    <div className="panel">
      <div className="flex items-center justify-between mb-3">
        <div className="font-display text-sm font-semibold text-white">Recent Activity</div>
        <button className="btn-sm text-xs">View All</button>
      </div>

      <div className="space-y-0">
        {activityItems.map((item, i) => (
          <div
            key={i}
            className="flex gap-2.5 py-2.5 border-b border-border/40 last:border-b-0"
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] flex-shrink-0 mt-0.5 ${item.bg} ${item.color}`}
            >
              {item.icon}
            </div>
            <div>
              <div className="text-[12.5px] text-text-primary leading-relaxed">{item.text}</div>
              <div className="text-[11px] text-text-muted mt-0.5">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
