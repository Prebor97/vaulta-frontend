// app/dashboard/Topbar.tsx
"use client";

import { Bell, Search, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function DashboardTopbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="h-14 sm:h-16 border-b border-vaulta-border bg-vaulta-bg2 flex items-center px-4 sm:px-6 gap-3 shrink-0 z-30">
      {/* Mobile: hamburger + logo */}
      <button
        onClick={onMenuClick}
        className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-vaulta-bg3 text-vaulta-text2 transition-colors shrink-0"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile logo (topbar) */}
      <Link href="/dashboard" className="lg:hidden flex items-center gap-2">
        <Image
          src="/vaulta_logo.png"
          alt="Vaulta"
          width={22}
          height={22}
          className="object-contain"
          style={{ filter: "brightness(10)" }}
        />
        <span className="font-semibold text-base tracking-tight">Vaulta</span>
      </Link>

      {/* Search — hidden on small mobile, visible from sm */}
      <div className="hidden sm:flex flex-1 max-w-xs">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-vaulta-text3 w-3.5 h-3.5" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-vaulta-bg3 border border-vaulta-border pl-9 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Status badge — desktop only */}
        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-vaulta-bg3 border border-vaulta-border text-xs text-vaulta-text3">
          <span className="w-1.5 h-1.5 rounded-full bg-vaulta-green pulse-dot" />
          All systems normal
        </div>

        {/* Search icon on mobile */}
        <button className="sm:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-vaulta-bg3 transition-colors">
          <Search className="w-4 h-4 text-vaulta-text2" />
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-vaulta-bg3 transition-colors">
          <Bell className="w-4 h-4 text-vaulta-text2" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-vaulta-red rounded-full border-2 border-vaulta-bg2" />
        </button>

        <div className="w-px h-5 bg-vaulta-border mx-1 hidden sm:block" />

        {/* User */}
        <button className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-vaulta-bg3 transition-colors">
          <div className="w-7 h-7 bg-gradient-to-br from-vaulta-accent to-vaulta-purple rounded-lg flex items-center justify-center text-white font-bold text-xs shrink-0">
            CO
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-medium leading-none">Chidi Okonkwo</div>
            <div className="text-[10px] text-vaulta-text3 mt-0.5">Pro Account</div>
          </div>
          <span className="text-vaulta-text3 text-xs hidden md:block">▾</span>
        </button>
      </div>
    </header>
  );
}