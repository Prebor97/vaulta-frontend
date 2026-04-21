// app/dashboard/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { name: "Overview",  href: "/dashboard",           icon: "⊞", group: "main"    },
  { name: "Wallets",   href: "/dashboard/wallets",   icon: "◈", group: "main"    },
  { name: "Transfers", href: "/dashboard/transfers", icon: "⇄", group: "main"    },
  { name: "Bills",     href: "/dashboard/bills",     icon: "⊟", group: "main"    },
  { name: "Savings",   href: "/dashboard/savings",   icon: "◎", group: "earn"    },
  { name: "Crypto",    href: "/dashboard/crypto",    icon: "⬡", group: "earn"    },
  { name: "Cards",     href: "/dashboard/cards",     icon: "▭", group: "earn"    },
  { name: "P2P",       href: "/dashboard/p2p",       icon: "⇌", group: "earn"    },
  { name: "History",   href: "/dashboard/history",   icon: "≡", group: "account" },
];

const grouped = [
  { label: "MAIN",    items: navItems.filter(n => n.group === "main")    },
  { label: "EARN",    items: navItems.filter(n => n.group === "earn")    },
  { label: "ACCOUNT", items: navItems.filter(n => n.group === "account") },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

function SidebarInner({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  return (
    <aside className="w-64 bg-vaulta-bg2 border-r border-vaulta-border h-full flex flex-col">
      {/* Logo */}
      <div className="px-5 h-16 flex items-center justify-between border-b border-vaulta-border shrink-0">
        <Link href="/dashboard" className="flex items-center gap-2.5" onClick={onClose}>
          <Image
            src="/vaulta_logo.png"
            alt="Vaulta"
            width={26}
            height={26}
            className="object-contain"
            style={{ filter: "brightness(10)" }}
          />
          <span className="font-semibold text-lg tracking-tight">Vaulta</span>
        </Link>
        <button
          onClick={onClose}
          className="lg:hidden w-7 h-7 flex items-center justify-center rounded-lg text-vaulta-text3 hover:bg-vaulta-bg3 hover:text-vaulta-text transition-colors text-sm"
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 overflow-y-auto space-y-5">
        {grouped.map(group => (
          <div key={group.label}>
            <div className="px-3 mb-1.5 text-[10px] font-semibold tracking-widest text-vaulta-text3">
              {group.label}
            </div>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      active
                        ? "bg-vaulta-accent-dim text-vaulta-accent"
                        : "text-vaulta-text2 hover:text-vaulta-text hover:bg-vaulta-bg3"
                    }`}
                  >
                    <span className={`text-base w-5 text-center shrink-0 ${active ? "text-vaulta-accent" : "text-vaulta-text3"}`}>
                      {item.icon}
                    </span>
                    {item.name}
                    {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-vaulta-accent shrink-0" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-vaulta-border shrink-0">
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

export default function DashboardSidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Desktop: static */}
      <div className="hidden lg:flex h-full shrink-0">
        <SidebarInner onClose={() => {}} />
      </div>

      {/* Mobile: drawer */}
      {open && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <div
            className="lg:hidden fixed inset-y-0 left-0 z-50"
            style={{ animation: "slideInLeft 0.22s cubic-bezier(0.25,0.46,0.45,0.94)" }}
          >
            <SidebarInner onClose={onClose} />
          </div>
        </>
      )}
    </>
  );
}