interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function PageHeader({ title, subtitle, breadcrumbs = [] }: PageHeaderProps) {
  return (
    <div className="mb-5">
      {breadcrumbs.length > 0 && (
        <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-1.5">
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-border">›</span>}
              {b.href ? (
                <a href={b.href} className="text-accent hover:underline">
                  {b.label}
                </a>
              ) : (
                <span>{b.label}</span>
              )}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-[20px] font-bold text-white">{title}</h1>
          <p className="text-[13px] text-text-muted mt-0.5">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-sm">📥 Export Report</button>
          <button className="btn-sm btn-primary">+ Add Product</button>
        </div>
      </div>
    </div>
  );
}
