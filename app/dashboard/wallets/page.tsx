// app/dashboard/wallets/page.tsx
"use client";

export default function WalletsPage() {
  const wallets = [
    {
      label: "Domestic Wallet",
      currency: "NGN",
      symbol: "₦",
      balance: "4,872,450",
      subBalance: "₦4,872,450",
      color: "bg-vaulta-green",
      textColor: "text-vaulta-green",
      actions: ["Fund", "Withdraw", "Send"],
    },
    {
      label: "USD Wallet",
      currency: "USD",
      symbol: "$",
      balance: "1,284.75",
      subBalance: "≈ ₦2,050,000",
      color: "bg-vaulta-accent",
      textColor: "text-vaulta-accent",
      actions: ["Convert", "Send", "Receive"],
    },
    {
      label: "GBP Wallet",
      currency: "GBP",
      symbol: "£",
      balance: "892.40",
      subBalance: "≈ ₦1,428,000",
      color: "bg-vaulta-purple",
      textColor: "text-vaulta-purple",
      actions: ["Convert", "Send", "Receive"],
    },
    {
      label: "EUR Wallet",
      currency: "EUR",
      symbol: "€",
      balance: "0.00",
      subBalance: "Not funded",
      color: "bg-vaulta-amber",
      textColor: "text-vaulta-amber",
      actions: ["Fund", "Convert", "Receive"],
    },
  ];

  const activity = [
    { wallet: "NGN Wallet", desc: "Salary from TechCorp",        amount: "+₦285,000",  time: "Today • 11:42 AM",   positive: true },
    { wallet: "USD Wallet", desc: "Currency conversion from NGN", amount: "+$320.00",   time: "Yesterday • 3:15 PM", positive: true },
    { wallet: "NGN Wallet", desc: "Bill payment – MTN Airtime",   amount: "–₦5,000",   time: "Apr 19 • 09:08 AM",  positive: false },
    { wallet: "GBP Wallet", desc: "International transfer in",    amount: "+£150.00",   time: "Apr 17 • 06:30 PM",  positive: true },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Wallets</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Manage all your currencies in one place</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-vaulta-accent hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all active:scale-95">
          <span>+</span> New Wallet
        </button>
      </div>

      {/* Total */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-vaulta-text3 uppercase tracking-widest font-medium">Total Portfolio</p>
            <p className="text-4xl font-semibold num mt-2">₦8,350,450</p>
            <p className="text-vaulta-text2 text-sm mt-1">≈ $5,219 USD</p>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-vaulta-green text-sm font-medium bg-vaulta-green-dim px-3 py-1 rounded-xl">
              ↑ +2.4% this week
            </span>
          </div>
        </div>
      </div>

      {/* Wallets grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {wallets.map((w, i) => (
          <div
            key={i}
            className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5 card-glow transition-all duration-200 group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-9 h-9 ${w.color} bg-opacity-10 rounded-xl flex items-center justify-center`}>
                <span className={`text-lg font-bold ${w.textColor}`}>{w.symbol}</span>
              </div>
              <div>
                <div className="text-sm font-medium">{w.label}</div>
                <div className="text-xs text-vaulta-text3 font-mono">{w.currency}</div>
              </div>
            </div>
            <div className="num text-2xl font-semibold mb-0.5">{w.balance}</div>
            <div className="text-xs text-vaulta-text3 mb-5">{w.subBalance}</div>
            <div className="flex gap-2">
              {w.actions.map((a, j) => (
                <button
                  key={j}
                  className="flex-1 py-2 text-xs font-medium rounded-xl border border-vaulta-border hover:bg-vaulta-bg3 hover:border-vaulta-border2 transition-all"
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Activity */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider">Recent Activity</h3>
          <a href="/dashboard/history" className="text-xs text-vaulta-accent hover:underline">All transactions →</a>
        </div>
        <div className="space-y-1">
          {activity.map((item, i) => (
            <div key={i} className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 ${
                item.positive ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
              }`}>
                {item.positive ? "↙" : "↗"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{item.wallet}</div>
                <div className="text-xs text-vaulta-text3">{item.desc}</div>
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