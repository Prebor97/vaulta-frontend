// app/dashboard/cards/page.tsx
"use client";

import { useState } from "react";

export default function CardsPage() {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      type: "Virtual USD",
      label: "Vaulta Virtual USD",
      number: "**** **** **** 4821",
      expiry: "09/27",
      balance: "$1,284.75",
      grad: "from-vaulta-accent to-vaulta-purple",
      status: "active",
    },
    {
      type: "Naira",
      label: "Vaulta Naira Card",
      number: "**** **** **** 9934",
      expiry: "12/26",
      balance: "₦4,872,450",
      grad: "from-slate-600 to-slate-800",
      status: "active",
    },
  ];

  const transactions = [
    { desc: "Netflix Subscription", amount: "–$15.99",  time: "Today",     merchant: "netflix.com"  },
    { desc: "Amazon Purchase",      amount: "–$89.50",  time: "Yesterday", merchant: "amazon.com"   },
    { desc: "Spotify Premium",      amount: "–$9.99",   time: "Apr 19",    merchant: "spotify.com"  },
    { desc: "Vercel Pro",           amount: "–$20.00",  time: "Apr 17",    merchant: "vercel.com"   },
  ];

  const c = cards[activeCard];

  return (
    <div className="max-w-screen-xl mx-auto space-y-5 animate-fade-up">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Cards</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Virtual and physical cards for global payments</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-vaulta-accent hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all active:scale-95 shrink-0">
          <span>+</span> Request Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">

        {/* Card visual panel */}
        <div className="lg:col-span-5 space-y-4">
          {/* Card type switcher */}
          <div className="flex gap-2">
            {cards.map((card, i) => (
              <button
                key={i}
                onClick={() => setActiveCard(i)}
                className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${
                  activeCard === i
                    ? "border-vaulta-accent bg-vaulta-accent-dim text-vaulta-accent"
                    : "border-vaulta-border text-vaulta-text2 hover:border-vaulta-border2"
                }`}
              >
                {card.type}
              </button>
            ))}
          </div>

          {/* Card face — responsive aspect ratio */}
          <div
            className={`bg-gradient-to-br ${c.grad} rounded-2xl p-5 sm:p-6 relative overflow-hidden`}
            style={{ aspectRatio: "1.586 / 1" }}
          >
            {/* subtle grid texture */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg,white 0,white 1px,transparent 0,transparent 50%)",
                backgroundSize: "12px 12px",
              }}
            />
            <div className="relative h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-white/50 text-[10px] sm:text-xs uppercase tracking-wider">Vaulta</div>
                  <div className="text-white font-semibold text-sm mt-0.5">{c.label}</div>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  V
                </div>
              </div>
              <div>
                <div className="text-white font-mono text-sm sm:text-base tracking-widest mb-3 sm:mb-4">
                  {c.number}
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-white/40 text-[9px] sm:text-[10px] uppercase tracking-wider">Expires</div>
                    <div className="text-white font-mono text-sm sm:text-base">{c.expiry}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/40 text-[9px] sm:text-[10px] uppercase tracking-wider">Balance</div>
                    <div className="text-white font-semibold text-sm sm:text-base num">{c.balance}</div>
                  </div>
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/30" />
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card actions */}
          <div className="grid grid-cols-3 gap-2">
            {["Freeze", "Details", "Limits"].map((a, i) => (
              <button key={i} className="py-2.5 text-xs font-medium border border-vaulta-border hover:bg-vaulta-bg3 rounded-xl transition-colors">
                {a}
              </button>
            ))}
          </div>

          {/* Card stats */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-vaulta-bg2 border border-vaulta-border rounded-xl p-3">
              <div className="text-xs text-vaulta-text3 mb-1">This Month</div>
              <div className="text-base font-semibold text-vaulta-red num">–$135.48</div>
            </div>
            <div className="bg-vaulta-bg2 border border-vaulta-border rounded-xl p-3">
              <div className="text-xs text-vaulta-text3 mb-1">Spend Limit</div>
              <div className="text-base font-semibold num">$2,000</div>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-7 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-vaulta-text3 uppercase tracking-wider">Card Transactions</h3>
            <a href="/dashboard/history" className="text-xs text-vaulta-accent hover:underline">All →</a>
          </div>
          <div className="space-y-0.5">
            {transactions.map((tx, i) => (
              <div key={i} className="flex items-center gap-3 px-2 sm:px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
                <div className="w-8 h-8 bg-vaulta-bg3 rounded-xl flex items-center justify-center text-sm shrink-0">
                  💳
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{tx.desc}</div>
                  <div className="text-xs text-vaulta-text3">{tx.merchant}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-semibold text-vaulta-red num">{tx.amount}</div>
                  <div className="text-xs text-vaulta-text3">{tx.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Security notice */}
          <div className="mt-4 flex items-start gap-3 p-3 rounded-xl bg-vaulta-bg3 border border-vaulta-border">
            <span className="text-vaulta-green text-lg shrink-0">🔒</span>
            <div>
              <div className="text-xs font-semibold">3D Secure enabled</div>
              <div className="text-xs text-vaulta-text3 mt-0.5">All transactions are verified with your PIN or biometrics.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}