// app/dashboard/layout.tsx
"use client";

import { useState } from "react";
import DashboardSidebar from "./Sidebar";
import DashboardTopbar from "./Topbar";
import MobileNav from "./MobileNav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-[100dvh] flex overflow-hidden bg-vaulta-bg">
      {/* Sidebar */}
      <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <DashboardTopbar onMenuClick={() => setSidebarOpen(true)} />
        {/* Extra bottom padding on mobile for the bottom nav bar */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav />
    </div>
  );
}