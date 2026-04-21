// app/dashboard/MobileNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const mobileNavItems = [
  { name: "Home",      href: "/dashboard",           icon: "⊞" },
  { name: "Wallets",   href: "/dashboard/wallets",   icon: "◈" },
  { name: "Send",      href: "/dashboard/transfers", icon: "⇄" },
  { name: "Bills",     href: "/dashboard/bills",     icon: "⊟" },
  { name: "More",      href: "/dashboard/savings",   icon: "⋯" },
];

export default function MobileNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  return (
    <nav className="mobile-nav-bar lg:hidden">
      <div className="flex items-center justify-around px-2 h-16">
        {mobileNavItems.map(item => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors min-w-[56px] ${
                active ? "text-vaulta-accent" : "text-vaulta-text3"
              }`}
            >
              <span className="text-xl leading-none">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.name}</span>
              {active && <span className="w-1 h-1 rounded-full bg-vaulta-accent" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}