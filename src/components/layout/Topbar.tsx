"use client";

import { useState } from "react";

export default function Topbar() {
  const [search, setSearch] = useState("");

  return (
    <header className="h-[60px] bg-bg-sidebar border-b border-border flex items-center px-6 gap-4 flex-shrink-0">
      {/* Search */}
      <div className="relative flex-1 max-w-xs">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted text-sm">🔍</span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search orders, products, customers…"
          className="w-full bg-bg-primary border border-border rounded-lg py-1.5 pl-9 pr-3 text-[13px] text-text-primary placeholder:text-text-muted outline-none focus:border-accent transition-colors"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Date */}
        <button className="w-9 h-9 rounded-lg bg-bg-primary border border-border flex items-center justify-center text-text-muted hover:border-accent hover:text-text-primary transition-all text-sm">
          📅
        </button>

        {/* Notifications */}
        <button className="w-9 h-9 rounded-lg bg-bg-primary border border-border flex items-center justify-center text-text-muted hover:border-accent hover:text-text-primary transition-all text-sm relative">
          🔔
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-status-red rounded-full border border-bg-sidebar" />
        </button>

        {/* Messages */}
        <button className="w-9 h-9 rounded-lg bg-bg-primary border border-border flex items-center justify-center text-text-muted hover:border-accent hover:text-text-primary transition-all text-sm relative">
          📨
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full border border-bg-sidebar" />
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-border" />

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-xs font-semibold text-white">
            PS
          </div>
          <div>
            <div className="text-[13px] font-medium text-text-primary leading-tight">Priti Seller</div>
            <div className="text-[11px] text-text-muted leading-tight">Admin · Pro Plan</div>
          </div>
          <span className="text-text-muted text-xs ml-1">▾</span>
        </div>
      </div>
    </header>
  );
}
