// app/dashboard/p2p/page.tsx
"use client";

import { useState } from "react";

export default function P2PPage() {
  const [mode, setMode] = useState<"buy" | "sell">("buy");

  const listings = [
    { user: "Emeka O.",   rating: "4.9", trades: "342", rate: "₦1,620/USDT", min: "₦10,000",  max: "₦500,000",  available: "USDT 320", payment: "Bank Transfer" },
    { user: "Amaka B.",   rating: "4.8", trades: "218", rate: "₦1,618/USDT", min: "₦5,000",   max: "₦200,000",  available: "USDT 150", payment: "Opay / Palmpay" },
    { user: "Tunde F.",   rating: "5.0", trades: "890", rate: "₦1,625/USDT", min: "₦50,000",  max: "₦2,000,000", available: "USDT 1,200", payment: "Bank Transfer" },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">P2P Trading</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Trade crypto directly with other verified users</p>
        </div>
        <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1">
          {(["buy", "sell"] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === m
                  ? m === "buy"
                    ? "bg-vaulta-green text-black shadow-sm"
                    : "bg-vaulta-red text-white shadow-sm"
                  : "text-vaulta-text2 hover:text-vaulta-text"
              }`}
            >
              {m === "buy" ? "I want to Buy" : "I want to Sell"}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select className="bg-vaulta-bg2 border border-vaulta-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-vaulta-border2">
          <option>USDT</option>
          <option>BTC</option>
          <option>ETH</option>
        </select>
        <select className="bg-vaulta-bg2 border border-vaulta-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-vaulta-border2">
          <option>All Payment Methods</option>
          <option>Bank Transfer</option>
          <option>Opay / Palmpay</option>
        </select>
        <input
          type="text"
          placeholder="Amount in NGN"
          className="bg-vaulta-bg2 border border-vaulta-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3"
        />
      </div>

      {/* Listings */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl overflow-hidden">
        <div className="grid grid-cols-6 px-5 py-3 text-xs font-semibold text-vaulta-text3 uppercase tracking-wider border-b border-vaulta-border">
          <div className="col-span-2">Trader</div>
          <div>Rate</div>
          <div>Limit</div>
          <div>Payment</div>
          <div />
        </div>
        {listings.map((l, i) => (
          <div key={i} className="grid grid-cols-6 items-center px-5 py-4 border-b border-vaulta-border last:border-none hover:bg-vaulta-bg3 transition-colors">
            <div className="col-span-2 flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-vaulta-accent to-vaulta-purple rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0">
                {l.user.split(" ")[0][0]}
              </div>
              <div>
                <div className="text-sm font-medium">{l.user}</div>
                <div className="text-xs text-vaulta-text3">⭐ {l.rating} · {l.trades} trades</div>
              </div>
            </div>
            <div className="text-sm font-semibold num">{l.rate}</div>
            <div>
              <div className="text-xs text-vaulta-text3">{l.min} – {l.max}</div>
              <div className="text-xs text-vaulta-green">{l.available}</div>
            </div>
            <div className="text-xs text-vaulta-text2">{l.payment}</div>
            <div>
              <button className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all active:scale-95 ${
                mode === "buy"
                  ? "bg-vaulta-green text-black hover:bg-green-500"
                  : "bg-vaulta-red text-white hover:bg-red-500"
              }`}>
                {mode === "buy" ? "Buy" : "Sell"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}