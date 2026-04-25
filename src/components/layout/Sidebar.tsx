"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { navItems, navItemsCommerce, navItemsManage } from "@/lib/data";
import type { NavItem } from "@/types";

interface SidebarProps {
  activeHref?: string;
}

function NavGroup({ label }: { label: string }) {
  return (
    <div className="px-5 py-2 pt-5 text-[10px] font-semibold tracking-widest text-text-muted uppercase">
      {label}
    </div>
  );
}

function SidebarItem({
  item,
  isActive,
  onClick,
}: {
  item: NavItem;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn("sidebar-nav-item", isActive && "active")}
    >
      <span className="text-base leading-none">{item.icon}</span>
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span
          className={cn(
            "ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full text-white",
            item.badgeColor === "amber" ? "bg-status-amber" : "bg-status-red"
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar({ activeHref = "/" }: SidebarProps) {
  const [active, setActive] = useState(activeHref);

  const allItems = [...navItems, ...navItemsCommerce, ...navItemsManage];

  return (
    <aside className="w-[230px] bg-bg-sidebar border-r border-border flex flex-col flex-shrink-0 overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-[22px] flex items-center gap-2.5 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-teal flex items-center justify-center text-base">
          🛒
        </div>
        <div>
          <div className="font-display font-bold text-[15px] text-white">SellerHub</div>
          <div className="text-accent-teal text-[11px]">Admin Dashboard</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3">
        <NavGroup label="Main" />
        {navItems.map((item) => (
          <SidebarItem
            key={item.href}
            item={item}
            isActive={active === item.href}
            onClick={() => setActive(item.href)}
          />
        ))}

        <NavGroup label="Commerce" />
        {navItemsCommerce.map((item) => (
          <SidebarItem
            key={item.href}
            item={item}
            isActive={active === item.href}
            onClick={() => setActive(item.href)}
          />
        ))}

        <NavGroup label="Manage" />
        {navItemsManage.map((item) => (
          <SidebarItem
            key={item.href}
            item={item}
            isActive={active === item.href}
            onClick={() => setActive(item.href)}
          />
        ))}
      </nav>

      {/* User Footer */}
      <div className="px-5 py-4 border-t border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-xs font-semibold text-white flex-shrink-0">
            JS
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-medium text-text-primary truncate">Priti Seller</div>
            <div className="text-[11px] text-text-muted">Pro Seller · Verified</div>
          </div>
          <span className="text-text-muted text-xs">⚙️</span>
        </div>
      </div>
    </aside>
  );
}
