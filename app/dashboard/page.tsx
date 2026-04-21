// app/dashboard/page.tsx
export default function DashboardPage() {
  const stats = [
    {
      label: "Total Balance",
      value: "₦4,872,450",
      sub: "+₦248,000 today",
      subColor: "text-vaulta-green",
      accent: "border-vaulta-border",
    },
    {
      label: "USD Wallet",
      value: "$1,284.75",
      sub: "≈ ₦2,050,000",
      subColor: "text-vaulta-text3",
      accent: "border-vaulta-border",
    },
    {
      label: "Spent This Month",
      value: "₦892,340",
      sub: "↑ 12% vs last month",
      subColor: "text-vaulta-red",
      accent: "border-vaulta-border",
    },
    {
      label: "Savings Locked",
      value: "₦1,250,000",
      sub: "8.5% p.a. interest",
      subColor: "text-vaulta-green",
      accent: "border-vaulta-border",
    },
  ];

  const quickActions = [
    { label: "Send Money",   icon: "↗" },
    { label: "Fund Wallet",  icon: "+" },
    { label: "Pay Bills",    icon: "⊟" },
    { label: "Buy Crypto",   icon: "⬡" },
    { label: "Virtual Card", icon: "▭" },
    { label: "Exchange",     icon: "⇄" },
  ];

  const transactions = [
    { desc: "Transfer to Adaora Eze",    amount: "-₦45,000",   time: "2 mins ago",   type: "debit"  },
    { desc: "Salary from TechCorp",      amount: "+₦285,000",  time: "Yesterday",    type: "credit" },
    { desc: "NEPA Bill Payment",         amount: "-₦12,800",   time: "2 days ago",   type: "debit"  },
    { desc: "MTN Airtime Recharge",      amount: "-₦2,000",    time: "Apr 19",       type: "debit"  },
    { desc: "Crypto Sale — BTC",         amount: "+₦92,450",   time: "Apr 18",       type: "credit" },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Good morning, Chidi 👋</h1>
        <p className="text-vaulta-text2 text-sm mt-1">Here&apos;s your financial overview for today</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`bg-vaulta-bg2 border ${s.accent} rounded-2xl p-5 card-glow transition-all duration-200`}
          >
            <div className="text-xs text-vaulta-text3 font-medium uppercase tracking-wider mb-3">{s.label}</div>
            <div className="text-2xl font-semibold num">{s.value}</div>
            <div className={`text-xs mt-2 ${s.subColor}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Quick Actions */}
        <div className="lg:col-span-4 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider mb-4">Quick Actions</h3>
          <div className="grid grid-cols-3 gap-2.5">
            {quickActions.map((a, i) => (
              <button
                key={i}
                className="flex flex-col items-center gap-2 py-4 rounded-xl bg-vaulta-bg3 hover:bg-vaulta-bg4 border border-vaulta-border hover:border-vaulta-border2 transition-all active:scale-95 text-xs font-medium text-vaulta-text2 hover:text-vaulta-text"
              >
                <span className="text-xl text-vaulta-text">{a.icon}</span>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-8 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider">Recent Activity</h3>
            <a href="/dashboard/history" className="text-xs text-vaulta-accent hover:underline">View all →</a>
          </div>
          <div className="space-y-1">
            {transactions.map((tx, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors"
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 ${
                  tx.type === "credit" ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
                }`}>
                  {tx.type === "credit" ? "↙" : "↗"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{tx.desc}</div>
                  <div className="text-xs text-vaulta-text3">{tx.time}</div>
                </div>
                <div className={`text-sm font-semibold num shrink-0 ${
                  tx.type === "credit" ? "text-vaulta-green" : "text-vaulta-text2"
                }`}>
                  {tx.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Balance Breakdown */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider mb-4">Portfolio Breakdown</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Domestic NGN",  val: "₦4,872,450", pct: 60, color: "bg-vaulta-green" },
            { label: "USD Wallet",    val: "$1,284.75",   pct: 25, color: "bg-vaulta-accent" },
            { label: "Crypto",        val: "₦8,130,000",  pct: 10, color: "bg-vaulta-amber" },
            { label: "Savings",       val: "₦1,250,000",  pct: 5,  color: "bg-vaulta-purple" },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-vaulta-text3">{item.label}</span>
                <span className="text-vaulta-text2 num">{item.pct}%</span>
              </div>
              <div className="h-1.5 bg-vaulta-bg3 rounded-full overflow-hidden mb-2">
                <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
              </div>
              <div className="text-sm font-semibold num">{item.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}