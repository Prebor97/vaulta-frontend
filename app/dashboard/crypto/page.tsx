// app/dashboard/crypto/page.tsx
"use client";

import { useState } from "react";

export default function CryptoPage() {
  const [tab, setTab] = useState<"portfolio" | "market" | "p2p">("portfolio");
  const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");

  const assets = [
    { symbol: "BTC", name: "Bitcoin",  balance: "0.042",  value: "₦4,850,000", change: "+2.8%",  positive: true,  color: "from-orange-500 to-amber-500" },
    { symbol: "ETH", name: "Ethereum", balance: "1.25",   value: "₦1,920,000", change: "–1.2%", positive: false, color: "from-blue-500 to-purple-500" },
    { symbol: "USDT", name: "Tether", balance: "850",     value: "₦1,360,000", change: "0%",    positive: true,  color: "from-teal-500 to-green-500" },
  ];

  const market = [
    { symbol: "BTC",  name: "Bitcoin",  price: "₦112,450,000", change: "+2.8", positive: true  },
    { symbol: "ETH",  name: "Ethereum", price: "₦1,540,000",   change: "–1.2", positive: false },
    { symbol: "USDT", name: "Tether",   price: "₦1,600",       change: "0.0",  positive: true  },
    { symbol: "SOL",  name: "Solana",   price: "₦28,500",      change: "+4.5", positive: true  },
    { symbol: "BNB",  name: "BNB",      price: "₦87,200",      change: "–0.7", positive: false },
  ];

  const tabs = [
    { key: "portfolio", label: "Portfolio" },
    { key: "market",    label: "Market"    },
    { key: "p2p",       label: "P2P"       },
  ] as const;

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Crypto</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Trade, hold, and grow your digital assets</p>
        </div>
        <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t.key ? "bg-vaulta-bg2 text-vaulta-text shadow-sm" : "text-vaulta-text2 hover:text-vaulta-text"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "portfolio" && (
        <>
          {/* Portfolio value */}
          <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-vaulta-text3 uppercase tracking-widest font-medium">Total Crypto Value</p>
                <p className="text-4xl font-semibold num mt-2">₦8,130,000</p>
                <p className="text-vaulta-green text-sm mt-1">+₦1,240 today</p>
              </div>
              <div className="text-right">
                <div className="text-xs text-vaulta-text3 mb-3">3 Assets</div>
                <button className="px-4 py-2 bg-vaulta-accent hover:bg-blue-500 text-white text-sm font-medium rounded-xl transition-colors">
                  Deposit Crypto
                </button>
              </div>
            </div>
          </div>

          {/* Assets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {assets.map((a) => (
              <div key={a.symbol} className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5 card-glow transition-all duration-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${a.color} rounded-xl flex items-center justify-center text-white font-bold text-sm`}>
                    {a.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-medium">{a.symbol}</div>
                    <div className="text-xs text-vaulta-text3">{a.name}</div>
                  </div>
                  <span className={`ml-auto text-xs font-semibold px-2 py-0.5 rounded-lg ${
                    a.positive ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
                  }`}>
                    {a.change}
                  </span>
                </div>
                <div className="text-2xl font-semibold num">{a.balance}</div>
                <div className="text-xs text-vaulta-text3 mt-0.5 num">{a.value}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "market" && (
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider mb-4">Live Prices (NGN)</h3>
          <div className="space-y-1">
            {market.map((coin) => (
              <div key={coin.symbol} className="flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
                <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center font-bold text-white text-xs shrink-0">
                  {coin.symbol.slice(0,2)}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{coin.symbol}</div>
                  <div className="text-xs text-vaulta-text3">{coin.name}</div>
                </div>
                <div className="text-sm font-semibold num">{coin.price}</div>
                <div className={`text-xs font-semibold px-2 py-0.5 rounded-lg min-w-[52px] text-center ${
                  coin.positive ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
                }`}>
                  {coin.change}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "p2p" && (
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6 text-center">
          <div className="w-16 h-16 bg-vaulta-purple/10 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">⇌</div>
          <h3 className="font-semibold text-xl mb-2">P2P Marketplace</h3>
          <p className="text-vaulta-text3 text-sm mb-6 max-w-sm mx-auto">Buy or sell crypto directly with verified users at competitive rates</p>
          <button className="px-8 py-4 bg-vaulta-purple hover:bg-purple-500 text-white font-semibold rounded-xl transition-colors">
            Browse P2P Listings →
          </button>
        </div>
      )}

      {/* Quick trade */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-5">
          <h3 className="text-sm font-semibold text-vaulta-text3 uppercase tracking-wider flex-1">Quick Trade</h3>
          <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1">
            {(["buy", "sell"] as const).map(m => (
              <button
                key={m}
                onClick={() => setTradeMode(m)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  tradeMode === m
                    ? m === "buy"
                      ? "bg-vaulta-green text-black shadow-sm"
                      : "bg-vaulta-red text-white shadow-sm"
                    : "text-vaulta-text2 hover:text-vaulta-text"
                }`}
              >
                {m === "buy" ? "Buy" : "Sell"}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <select className="bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2">
            <option>BTC — Bitcoin</option>
            <option>ETH — Ethereum</option>
            <option>USDT — Tether</option>
            <option>SOL — Solana</option>
          </select>
          <input
            type="text"
            placeholder={tradeMode === "buy" ? "Amount in NGN" : "Amount in crypto"}
            className="bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3"
          />
          <button
            className={`py-3 font-semibold rounded-xl transition-all active:scale-[0.98] ${
              tradeMode === "buy"
                ? "bg-vaulta-green hover:bg-green-500 text-black"
                : "bg-vaulta-red hover:bg-red-500 text-white"
            }`}
          >
            {tradeMode === "buy" ? "Buy Now" : "Sell Now"}
          </button>
        </div>
      </div>
    </div>
  );
}