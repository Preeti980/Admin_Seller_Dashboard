import { topProducts } from "@/lib/data";
import { formatRevenue, getStockColor, getStockTextColor } from "@/lib/utils";

export default function TopProducts() {
  return (
    <div className="panel">
      <div className="flex items-center justify-between mb-3">
        <div className="font-display text-sm font-semibold text-white">Top Products</div>
        <button className="btn-sm text-xs">This Month</button>
      </div>

      {/* Product Rankings */}
      <div className="space-y-0">
        {topProducts.map((product) => (
          <div
            key={product.rank}
            className="flex items-center gap-2.5 py-2 border-b border-border/50 last:border-b-0"
          >
            <div className="text-[11px] font-bold text-text-muted w-4 flex-shrink-0">
              {product.rank}
            </div>
            <div className="text-lg flex-shrink-0">{product.emoji}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] text-text-primary truncate">{product.name}</div>
            </div>
            <div className="text-[13px] font-semibold text-white whitespace-nowrap">
              {formatRevenue(product.revenue)}
            </div>
          </div>
        ))}
      </div>

      {/* Inventory Alerts */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="font-display text-[13px] font-semibold text-white mb-3">
          Inventory Alerts
        </div>
        <div className="space-y-2.5">
          {topProducts.slice(0, 3).map((product) => (
            <div key={product.rank}>
              <div className="flex justify-between mb-1">
                <span className="text-[12px] text-text-primary truncate max-w-[140px]">
                  {product.name}
                </span>
                <span
                  className={`text-[12px] font-semibold ${getStockTextColor(
                    product.stock,
                    product.maxStock
                  )}`}
                >
                  {product.stock} left
                </span>
              </div>
              <div className="mini-bar">
                <div
                  className={`h-full rounded-sm transition-all ${getStockColor(
                    product.stock,
                    product.maxStock
                  )}`}
                  style={{ width: `${product.stock}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
