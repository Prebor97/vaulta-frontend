// app/dashboard/cards/page.tsx
"use client";

import { useState } from "react";

export default function CardsPage() {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      type: "Virtual",
      label: "Vaulta Virtual USD",
      number: "**** **** **** 4821",
      expiry: "09/27",
      cvv: "•••",
      color: "from-vaulta-accent to-vaulta-purple",
      balance: "$1,284.75",
      status: "active",
    },
    {
      type: "Physical",
      label: "Vaulta Naira Card",
      number: "**** **** **** 9934",
      expiry: "12/26",
      cvv: "•••",
      color: "from-slate-700 to-slate-900",
      balance: "₦4,872,450",
      status: "active",
    },
  ];

  const transactions = [
    { desc: "Netflix Subscription",  amount: "–$15.99",  time: "Today",      merchant: "netflix.com"    },
    { desc: "Amazon Purchase",       amount: "–$89.50",  time: "Yesterday",  merchant: "amazon.com"     },
    { desc: "Spotify Premium",       amount: "–$9.99",   time: "Apr 19",     merchant: "spotify.com"    },
    { desc: "Vercel Pro",            amount: "–$20.00",  time: "Apr 17",     merchant: "vercel.com"     },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Cards</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Virtual and physical cards for global payments</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-vaulta-accent hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all active:scale-95">
          <span>+</span> Request Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card visual */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex gap-3">
            {cards.map((c, i) => (
              <button
                key={i}
                onClick={() => setActiveCard(i)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${
                  activeCard === i
                    ? "border-vaulta-accent bg-vaulta-accent-dim text-vaulta-accent"
                    : "border-vaulta-border text-vaulta-text2 hover:border-vaulta-border2"
                }`}
              >
                {c.type}
              </button>
            ))}
          </div>

          {/* Card face */}
          {cards[activeCard] && (() => {
            const c = cards[activeCard];
            return (
              <div className={`bg-gradient-to-br ${c.color} rounded-2xl p-6 aspect-[1.586/1] flex flex-col justify-between relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "10px 10px" }} />
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-white/60 text-xs">Vaulta</div>
                    <div className="text-white font-semibold text-sm mt-0.5">{c.label}</div>
                  </div>
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-sm">V</div>
                </div>
                <div>
                  <div className="text-white font-mono text-sm tracking-wider mb-3">{c.number}</div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-white/50 text-xs">EXPIRES</div>
                      <div className="text-white font-mono text-sm">{c.expiry}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white/50 text-xs">BALANCE</div>
                      <div className="text-white font-semibold text-sm num">{c.balance}</div>
                    </div>
                    <div className="w-10 h-7 bg-white/20 rounded flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-white/60 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Card actions */}
          <div className="grid grid-cols-3 gap-2">
            {["Freeze Card", "Show Details", "Manage Limits"].map((a, i) => (
              <button key={i} className="py-2.5 text-xs font-medium border border-vaulta-border hover:bg-vaulta-bg3 rounded-xl transition-colors">
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-7 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider">Card Transactions</h3>
            <a href="/dashboard/history" className="text-xs text-vaulta-accent hover:underline">All →</a>
          </div>
          <div className="space-y-1">
            {transactions.map((tx, i) => (
              <div key={i} className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
                <div className="w-8 h-8 bg-vaulta-bg3 rounded-xl flex items-center justify-center text-xs shrink-0">💳</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{tx.desc}</div>
                  <div className="text-xs text-vaulta-text3">{tx.merchant}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-vaulta-red num">{tx.amount}</div>
                  <div className="text-xs text-vaulta-text3">{tx.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}