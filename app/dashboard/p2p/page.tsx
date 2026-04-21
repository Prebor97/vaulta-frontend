// app/dashboard/p2p/page.tsx
"use client";

import { useState } from "react";

export default function P2PPage() {
  const [mode, setMode] = useState<"buy" | "sell">("buy");

  const listings = [
    { user: "Emeka O.", rating: "4.9", trades: "342", rate: "₦1,620/USDT", min: "₦10k",  max: "₦500k",  available: "320 USDT",   payment: "Bank Transfer"  },
    { user: "Amaka B.", rating: "4.8", trades: "218", rate: "₦1,618/USDT", min: "₦5k",   max: "₦200k",  available: "150 USDT",   payment: "Opay / Palmpay" },
    { user: "Tunde F.", rating: "5.0", trades: "890", rate: "₦1,625/USDT", min: "₦50k",  max: "₦2m",    available: "1,200 USDT", payment: "Bank Transfer"  },
    { user: "Ngozi A.", rating: "4.7", trades: "156", rate: "₦1,615/USDT", min: "₦20k",  max: "₦300k",  available: "450 USDT",   payment: "Zenith Bank"    },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-5 animate-fade-up">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end gap-3 justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">P2P Trading</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Trade crypto directly with verified users</p>
        </div>
        <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1 self-start sm:self-auto">
          {(["buy", "sell"] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                mode === m
                  ? m === "buy"
                    ? "bg-vaulta-green text-black shadow-sm"
                    : "bg-vaulta-red text-white shadow-sm"
                  : "text-vaulta-text2"
              }`}
            >
              {m === "buy" ? "Buy Crypto" : "Sell Crypto"}
            </button>
          ))}
        </div>
      </div>

      {/* Filters — horizontal scroll on mobile */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap scrollbar-none">
        {[
          <select key="coin" className="shrink-0 bg-vaulta-bg2 border border-vaulta-border rounded-xl px-3 py-2 text-sm focus:outline-none">
            <option>USDT</option><option>BTC</option><option>ETH</option>
          </select>,
          <select key="payment" className="shrink-0 bg-vaulta-bg2 border border-vaulta-border rounded-xl px-3 py-2 text-sm focus:outline-none">
            <option>All Payment Methods</option><option>Bank Transfer</option><option>Opay / Palmpay</option>
          </select>,
          <input key="amount" type="text" inputMode="numeric" placeholder="Amount in NGN" className="shrink-0 bg-vaulta-bg2 border border-vaulta-border rounded-xl px-3 py-2 text-sm focus:outline-none placeholder-vaulta-text3 w-40" />,
        ]}
      </div>

      {/* Listings */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl overflow-hidden">
        {/* Desktop header */}
        <div className="hidden sm:grid grid-cols-12 px-5 py-3 text-[10px] font-semibold text-vaulta-text3 uppercase tracking-wider border-b border-vaulta-border">
          <div className="col-span-3">Trader</div>
          <div className="col-span-2">Rate</div>
          <div className="col-span-3">Limit / Available</div>
          <div className="col-span-2">Payment</div>
          <div className="col-span-2 text-right">Action</div>
        </div>

        {listings.map((l, i) => (
          <div key={i} className="border-b border-vaulta-border last:border-none hover:bg-vaulta-bg3 transition-colors">
            {/* Mobile layout: stacked card */}
            <div className="sm:hidden p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gradient-to-br from-vaulta-accent to-vaulta-purple rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0">
                    {l.user[0]}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{l.user}</div>
                    <div className="text-xs text-vaulta-text3">⭐ {l.rating} · {l.trades} trades</div>
                  </div>
                </div>
                <div className="text-sm font-semibold num">{l.rate}</div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-vaulta-text3">{l.min} – {l.max} · <span className="text-vaulta-green">{l.available}</span></span>
                <span className="text-vaulta-text2">{l.payment}</span>
              </div>
              <button className={`w-full py-2.5 text-sm font-semibold rounded-xl transition-all active:scale-[0.98] ${
                mode === "buy"
                  ? "bg-vaulta-green text-black hover:bg-green-500"
                  : "bg-vaulta-red text-white hover:bg-red-500"
              }`}>
                {mode === "buy" ? `Buy USDT` : `Sell USDT`}
              </button>
            </div>

            {/* Desktop layout: table row */}
            <div className="hidden sm:grid grid-cols-12 items-center px-5 py-4">
              <div className="col-span-3 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-vaulta-accent to-vaulta-purple rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0">
                  {l.user[0]}
                </div>
                <div>
                  <div className="text-sm font-medium">{l.user}</div>
                  <div className="text-xs text-vaulta-text3">⭐ {l.rating} · {l.trades} trades</div>
                </div>
              </div>
              <div className="col-span-2 text-sm font-semibold num">{l.rate}</div>
              <div className="col-span-3">
                <div className="text-xs text-vaulta-text3">{l.min} – {l.max}</div>
                <div className="text-xs text-vaulta-green">{l.available}</div>
              </div>
              <div className="col-span-2 text-xs text-vaulta-text2">{l.payment}</div>
              <div className="col-span-2 flex justify-end">
                <button className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all active:scale-95 ${
                  mode === "buy"
                    ? "bg-vaulta-green text-black hover:bg-green-500"
                    : "bg-vaulta-red text-white hover:bg-red-500"
                }`}>
                  {mode === "buy" ? "Buy" : "Sell"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Safety notice */}
      <div className="flex items-start gap-3 p-4 bg-vaulta-bg2 border border-vaulta-border rounded-2xl">
        <span className="text-xl shrink-0">🛡️</span>
        <div>
          <div className="text-sm font-semibold">Escrow protected</div>
          <div className="text-xs text-vaulta-text3 mt-0.5">Crypto is held in escrow until payment is confirmed. Only trade with verified users.</div>
        </div>
      </div>
    </div>
  );
}