import { cn } from "@/lib/utils";
import type { KpiData } from "@/types";

const colorMap = {
  blue: {
    icon: "bg-status-blue/15",
    before: "bg-status-blue",
  },
  purple: {
    icon: "bg-accent/15",
    before: "bg-accent",
  },
  green: {
    icon: "bg-status-green/15",
    before: "bg-status-green",
  },
  amber: {
    icon: "bg-status-amber/15",
    before: "bg-status-amber",
  },
};

export default function KpiCard({ card }: { card: KpiData }) {
  const colors = colorMap[card.color];

  return (
    <div className="kpi-card">
      {/* Decorative corner */}
      <div
        className={cn(
          "absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-[0.08]",
          colors.before
        )}
      />

      {/* Icon */}
      <div
        className={cn(
          "absolute top-4 right-4 w-9 h-9 rounded-[9px] flex items-center justify-center text-lg",
          colors.icon
        )}
      >
        {card.icon}
      </div>

      <div className="text-[12px] font-medium text-text-muted mb-1.5">{card.label}</div>
      <div className="font-display text-[22px] font-bold text-white mb-1.5">{card.value}</div>
      <div
        className={cn(
          "inline-flex items-center gap-1 text-[11.5px] font-medium px-2 py-0.5 rounded-md",
          card.changeType === "up"
            ? "bg-status-green/15 text-status-green"
            : "bg-status-red/15 text-status-red"
        )}
      >
        {card.change}
      </div>
    </div>
  );
}
