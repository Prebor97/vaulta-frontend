// app/dashboard/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Overview",   href: "/dashboard",            icon: "⊞",  group: "main" },
  { name: "Wallets",    href: "/dashboard/wallets",    icon: "◈",  group: "main" },
  { name: "Transfers",  href: "/dashboard/transfers",  icon: "⇄",  group: "main" },
  { name: "Bills",      href: "/dashboard/bills",      icon: "⊟",  group: "main" },
  { name: "Savings",    href: "/dashboard/savings",    icon: "◎",  group: "earn" },
  { name: "Crypto",     href: "/dashboard/crypto",     icon: "⬡",  group: "earn" },
  { name: "Cards",      href: "/dashboard/cards",      icon: "▭",  group: "earn" },
  { name: "P2P",        href: "/dashboard/p2p",        icon: "⇌",  group: "earn" },
  { name: "History",    href: "/dashboard/history",    icon: "≡",  group: "account" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  const grouped = [
    { label: "MAIN",    items: navItems.filter(n => n.group === "main") },
    { label: "EARN",    items: navItems.filter(n => n.group === "earn") },
    { label: "ACCOUNT", items: navItems.filter(n => n.group === "account") },
  ];

  return (
    <aside className="w-64 bg-vaulta-bg2 border-r border-vaulta-border h-full flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-6 h-16 flex items-center border-b border-vaulta-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-vaulta-accent rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm font-mono tracking-tight">V</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">Vaulta</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 overflow-y-auto space-y-6">
        {grouped.map(group => (
          <div key={group.label}>
            <div className="px-3 mb-2 text-[10px] font-semibold tracking-widest text-vaulta-text3">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      active
                        ? "bg-vaulta-accent-dim text-vaulta-accent"
                        : "text-vaulta-text2 hover:text-vaulta-text hover:bg-vaulta-bg3"
                    }`}
                  >
                    <span className={`text-base w-5 text-center ${active ? "text-vaulta-accent" : "text-vaulta-text3"}`}>
                      {item.icon}
                    </span>
                    {item.name}
                    {active && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-vaulta-accent" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-vaulta-border">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-vaulta-bg3 hover:bg-vaulta-bg4 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-vaulta-accent to-vaulta-purple flex items-center justify-center text-white font-bold text-xs shrink-0">
            CO
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">Chidi Okonkwo</div>
            <div className="text-xs text-vaulta-green flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-vaulta-green pulse-dot inline-block" />
              Verified
            </div>
          </div>
          <span className="text-vaulta-text3 text-xs">⋯</span>
        </div>
      </div>
    </aside>
  );
}