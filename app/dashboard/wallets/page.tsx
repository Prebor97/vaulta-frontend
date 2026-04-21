// app/dashboard/wallets/page.tsx
"use client";

export default function WalletsPage() {
  const wallets = [
    { label: "Domestic Wallet", currency: "NGN", symbol: "₦", balance: "4,872,450", subBalance: "₦4,872,450",  textColor: "text-vaulta-green",  iconBg: "bg-green-500/10",   actions: ["Fund", "Withdraw", "Send"] },
    { label: "USD Wallet",      currency: "USD", symbol: "$", balance: "1,284.75",  subBalance: "≈ ₦2,050,000", textColor: "text-vaulta-accent", iconBg: "bg-blue-500/10",    actions: ["Convert", "Send", "Receive"] },
    { label: "GBP Wallet",      currency: "GBP", symbol: "£", balance: "892.40",    subBalance: "≈ ₦1,428,000", textColor: "text-vaulta-purple", iconBg: "bg-purple-500/10",  actions: ["Convert", "Send", "Receive"] },
    { label: "EUR Wallet",      currency: "EUR", symbol: "€", balance: "0.00",      subBalance: "Not funded",   textColor: "text-vaulta-amber",  iconBg: "bg-amber-500/10",   actions: ["Fund", "Convert", "Receive"] },
  ];

  const activity = [
    { wallet: "NGN Wallet", desc: "Salary from TechCorp",        amount: "+₦285,000", time: "Today • 11:42 AM",    positive: true  },
    { wallet: "USD Wallet", desc: "Currency conversion from NGN", amount: "+$320.00",  time: "Yesterday • 3:15 PM", positive: true  },
    { wallet: "NGN Wallet", desc: "Bill payment – MTN Airtime",   amount: "–₦5,000",  time: "Apr 19 • 09:08 AM",  positive: false },
    { wallet: "GBP Wallet", desc: "International transfer in",    amount: "+£150.00",  time: "Apr 17 • 06:30 PM",  positive: true  },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-5 animate-fade-up">

      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Wallets</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Manage all your currencies in one place</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-vaulta-accent hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all active:scale-95 shrink-0">
          <span>+</span> <span className="hidden sm:inline">New</span> Wallet
        </button>
      </div>

      {/* Total */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] sm:text-xs text-vaulta-text3 uppercase tracking-widest font-medium">Total Portfolio</p>
            <p className="text-3xl sm:text-4xl font-semibold num mt-2">₦8,350,450</p>
            <p className="text-vaulta-text2 text-sm mt-1">≈ $5,219 USD</p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-vaulta-green text-xs font-medium bg-vaulta-green-dim px-2.5 py-1.5 rounded-xl shrink-0">
            ↑ +2.4% this week
          </span>
        </div>
      </div>

      {/* Wallet cards — 1 col mobile, 2 tablet, 4 desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {wallets.map((w, i) => (
          <div key={i} className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5 card-hover">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-9 h-9 ${w.iconBg} rounded-xl flex items-center justify-center shrink-0`}>
                <span className={`text-lg font-bold ${w.textColor}`}>{w.symbol}</span>
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium truncate">{w.label}</div>
                <div className="text-xs text-vaulta-text3 font-mono">{w.currency}</div>
              </div>
            </div>
            <div className="num text-2xl font-semibold mb-0.5">{w.balance}</div>
            <div className="text-xs text-vaulta-text3 mb-4">{w.subBalance}</div>
            <div className="flex gap-1.5 sm:gap-2">
              {w.actions.map((a, j) => (
                <button key={j} className="flex-1 py-2 text-xs font-medium rounded-xl border border-vaulta-border hover:bg-vaulta-bg3 hover:border-vaulta-border2 transition-all">
                  {a}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Activity */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-semibold text-vaulta-text3 uppercase tracking-wider">Recent Activity</h3>
          <a href="/dashboard/history" className="text-xs text-vaulta-accent hover:underline">All →</a>
        </div>
        <div className="space-y-0.5">
          {activity.map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-2 sm:px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 ${
                item.positive ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
              }`}>
                {item.positive ? "↙" : "↗"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{item.wallet}</div>
                <div className="text-xs text-vaulta-text3 truncate">{item.desc}</div>
              </div>
              <div className="text-right shrink-0">
                <div className={`text-sm font-semibold num ${item.positive ? "text-vaulta-green" : "text-vaulta-text2"}`}>
                  {item.amount}
                </div>
                <div className="text-xs text-vaulta-text3">{item.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}