// app/dashboard/bills/page.tsx
"use client";

import { useState } from "react";

const categories = [
  { name: "Airtime",     icon: "📱", color: "bg-blue-500/10 text-blue-400",   desc: "MTN, Glo, Airtel, 9mobile" },
  { name: "Electricity", icon: "⚡", color: "bg-yellow-500/10 text-yellow-400", desc: "EKEDC, IKEDC, AEDC" },
  { name: "Internet",    icon: "🌐", color: "bg-purple-500/10 text-purple-400", desc: "Spectranet, Smile, MTN" },
  { name: "Cable TV",    icon: "📺", color: "bg-red-500/10 text-red-400",       desc: "DSTV, GOTV, Startimes" },
  { name: "Water",       icon: "💧", color: "bg-cyan-500/10 text-cyan-400",     desc: "State water boards" },
  { name: "School Fees", icon: "🎓", color: "bg-green-500/10 text-green-400",  desc: "WAEC, JAMB, NECO" },
  { name: "Betting",     icon: "🎲", color: "bg-pink-500/10 text-pink-400",    desc: "Sportybet, Bet9ja, 1xbet" },
  { name: "Exam Pins",   icon: "📝", color: "bg-amber-500/10 text-amber-400",  desc: "WAEC, NECO tokens" },
];

export default function BillsPage() {
  const [selected, setSelected] = useState<string | null>(null);

  const cat = categories.find(c => c.name === selected);

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Bills & Payments</h1>
        <p className="text-vaulta-text2 text-sm mt-1">Pay utilities, subscriptions and more instantly</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Categories */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider">Categories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelected(cat.name)}
                className={`group bg-vaulta-bg2 border rounded-2xl p-4 text-left transition-all duration-150 hover:border-vaulta-border2 active:scale-[0.97] ${
                  selected === cat.name
                    ? "border-vaulta-accent bg-vaulta-accent-dim"
                    : "border-vaulta-border"
                }`}
              >
                <div className={`w-10 h-10 ${cat.color} rounded-xl flex items-center justify-center text-xl mb-3`}>
                  {cat.icon}
                </div>
                <div className="text-sm font-semibold">{cat.name}</div>
                <div className="text-xs text-vaulta-text3 mt-0.5 truncate">{cat.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Pay form */}
        <div className="lg:col-span-5 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6">
          {cat ? (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 ${cat.color} rounded-xl flex items-center justify-center text-xl`}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-semibold">Pay {cat.name}</h3>
                  <p className="text-xs text-vaulta-text3">{cat.desc}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Provider</label>
                  <select className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2">
                    <option>MTN</option>
                    <option>Glo</option>
                    <option>Airtel</option>
                    <option>9mobile</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">
                    {selected === "Electricity" ? "Meter Number" : "Phone / Account Number"}
                  </label>
                  <input
                    type="text"
                    placeholder={selected === "Electricity" ? "01234567890" : "08012345678"}
                    className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3"
                  />
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Amount (₦)</label>
                  <input
                    type="text"
                    placeholder="5,000"
                    className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-3xl font-semibold num focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3"
                  />
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Transaction PIN</label>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="••••"
                    className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-2xl num tracking-widest focus:outline-none focus:border-vaulta-border2"
                  />
                </div>
                <button className="w-full py-4 bg-vaulta-green hover:bg-green-500 text-black font-semibold rounded-xl transition-all active:scale-[0.98]">
                  Pay ₦5,000 →
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="w-full py-2.5 text-vaulta-text3 hover:text-vaulta-text text-sm transition-colors"
                >
                  ← Back
                </button>
              </div>
            </>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-vaulta-bg3 rounded-2xl flex items-center justify-center text-3xl mb-4">📄</div>
              <p className="font-medium">Select a category</p>
              <p className="text-vaulta-text3 text-sm mt-1 max-w-xs">Choose a bill type from the left to get started</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider">Recent Bill Payments</h3>
          <a href="/dashboard/history" className="text-xs text-vaulta-accent hover:underline">View all →</a>
        </div>
        <div className="space-y-1">
          {[
            { desc: "MTN Airtime • 08012345678",  amount: "–₦2,000",  time: "Today • 10:15 AM",  icon: "📱" },
            { desc: "EKEDC Electricity",           amount: "–₦18,500", time: "Yesterday",          icon: "⚡" },
            { desc: "GOTV Subscription",           amount: "–₦4,900",  time: "Apr 19",             icon: "📺" },
          ].map((bill, i) => (
            <div key={i} className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
              <div className="w-8 h-8 bg-vaulta-bg3 rounded-xl flex items-center justify-center text-sm shrink-0">
                {bill.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium">{bill.desc}</div>
                <div className="text-xs text-vaulta-text3">{bill.time}</div>
              </div>
              <div className="text-sm font-semibold num text-vaulta-red">{bill.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}