// app/dashboard/Topbar.tsx
"use client";

import { Bell, Search } from "lucide-react";

export default function DashboardTopbar() {
  return (
    <header className="h-16 border-b border-vaulta-border bg-vaulta-bg2 flex items-center px-6 gap-4 shrink-0 z-50">
      <div className="flex-1 max-w-sm">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-vaulta-text3 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-vaulta-bg3 border border-vaulta-border pl-9 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Network badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-vaulta-bg3 border border-vaulta-border text-xs text-vaulta-text3">
          <span className="w-1.5 h-1.5 rounded-full bg-vaulta-green pulse-dot" />
          All systems normal
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-vaulta-bg3 transition-colors">
          <Bell className="w-4 h-4 text-vaulta-text2" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-vaulta-red rounded-full border-2 border-vaulta-bg2" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-vaulta-border mx-1" />

        {/* User */}
        <button className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-vaulta-bg3 transition-colors">
          <div className="w-7 h-7 bg-gradient-to-br from-vaulta-accent to-vaulta-purple rounded-lg flex items-center justify-center text-white font-bold text-xs">
            CO
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-medium leading-none">Chidi Okonkwo</div>
            <div className="text-[10px] text-vaulta-text3 mt-0.5">Pro Account</div>
          </div>
          <span className="text-vaulta-text3 text-xs">▾</span>
        </button>
      </div>
    </header>
  );
}