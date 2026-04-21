// app/dashboard/crypto/page.tsx
"use client";

import { useState } from "react";

export default function CryptoPage() {
  const [tab, setTab] = useState<"portfolio" | "market" | "p2p">("portfolio");
  const [tradeMode, setTradeMode] = useState<"buy" | "sell">("buy");

  const assets = [
    { symbol: "BTC",  name: "Bitcoin",  balance: "0.042", value: "₦4,850,000", change: "+2.8%", positive: true,  grad: "from-orange-500 to-amber-500"  },
    { symbol: "ETH",  name: "Ethereum", balance: "1.25",  value: "₦1,920,000", change: "–1.2%", positive: false, grad: "from-blue-500 to-purple-500"    },
    { symbol: "USDT", name: "Tether",   balance: "850",   value: "₦1,360,000", change: "0%",   positive: true,  grad: "from-teal-500 to-green-500"    },
  ];

  const market = [
    { symbol: "BTC",  name: "Bitcoin",  price: "₦112,450,000", change: "+2.8", positive: true  },
    { symbol: "ETH",  name: "Ethereum", price: "₦1,540,000",   change: "–1.2", positive: false },
    { symbol: "USDT", name: "Tether",   price: "₦1,600",       change: "0.0",  positive: true  },
    { symbol: "SOL",  name: "Solana",   price: "₦28,500",      change: "+4.5", positive: true  },
    { symbol: "BNB",  name: "BNB",      price: "₦87,200",      change: "–0.7", positive: false },
  ];

  const tabs = [
    { key: "portfolio" as const, label: "Portfolio" },
    { key: "market"    as const, label: "Market"    },
    { key: "p2p"       as const, label: "P2P"       },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-5 animate-fade-up">

      {/* Header + tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end gap-3 justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Crypto</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Trade, hold, and grow your digital assets</p>
        </div>
        <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1 self-start sm:self-auto">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-3 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                tab === t.key ? "bg-vaulta-bg2 text-vaulta-text shadow-sm" : "text-vaulta-text2"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Portfolio tab */}
      {tab === "portfolio" && (
        <>
          <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] sm:text-xs text-vaulta-text3 uppercase tracking-widest font-medium">Total Crypto Value</p>
                <p className="text-3xl sm:text-4xl font-semibold num mt-2">₦8,130,000</p>
                <p className="text-vaulta-green text-sm mt-1">+₦1,240 today</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs text-vaulta-text3 mb-3">3 Assets</div>
                <button className="px-3 sm:px-4 py-2 bg-vaulta-accent hover:bg-blue-500 text-white text-xs sm:text-sm font-medium rounded-xl transition-colors">
                  Deposit
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {assets.map((a) => (
              <div key={a.symbol} className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5 card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br ${a.grad} rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                    {a.symbol.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{a.symbol}</div>
                    <div className="text-xs text-vaulta-text3">{a.name}</div>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg shrink-0 ${
                    a.positive ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
                  }`}>
                    {a.change}
                  </span>
                </div>
                <div className="text-xl sm:text-2xl font-semibold num">{a.balance}</div>
                <div className="text-xs text-vaulta-text3 mt-0.5 num">{a.value}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Market tab */}
      {tab === "market" && (
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
          <h3 className="text-xs font-semibold text-vaulta-text3 uppercase tracking-wider mb-4">Live Prices (NGN)</h3>
          <div className="space-y-0.5">
            {market.map((coin) => (
              <div key={coin.symbol} className="flex items-center gap-3 px-2 sm:px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors">
                <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center font-bold text-white text-xs shrink-0">
                  {coin.symbol.slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{coin.symbol}</div>
                  <div className="text-xs text-vaulta-text3 hidden sm:block">{coin.name}</div>
                </div>
                <div className="text-sm font-semibold num">{coin.price}</div>
                <div className={`text-xs font-semibold px-2 py-0.5 rounded-lg shrink-0 min-w-[48px] text-center ${
                  coin.positive ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
                }`}>
                  {coin.change}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* P2P tab */}
      {tab === "p2p" && (
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6 text-center">
          <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">⇌</div>
          <h3 className="font-semibold text-lg sm:text-xl mb-2">P2P Marketplace</h3>
          <p className="text-vaulta-text3 text-sm mb-6 max-w-xs mx-auto">Buy or sell crypto directly with verified users at competitive rates</p>
          <a href="/dashboard/p2p" className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-vaulta-purple hover:bg-purple-500 text-white font-semibold rounded-xl transition-colors">
            Browse Listings →
          </a>
        </div>
      )}

      {/* Quick trade */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-xs font-semibold text-vaulta-text3 uppercase tracking-wider">Quick Trade</h3>
          <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1">
            {(["buy", "sell"] as const).map(m => (
              <button
                key={m}
                onClick={() => setTradeMode(m)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                  tradeMode === m
                    ? m === "buy"
                      ? "bg-vaulta-green text-black shadow-sm"
                      : "bg-vaulta-red text-white shadow-sm"
                    : "text-vaulta-text2"
                }`}
              >
                {m === "buy" ? "Buy" : "Sell"}
              </button>
            ))}
          </div>
        </div>

        {/* Stack on mobile, row on sm+ */}
        <div className="flex flex-col sm:flex-row gap-3">
          <select className="flex-1 bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2">
            <option>BTC — Bitcoin</option>
            <option>ETH — Ethereum</option>
            <option>USDT — Tether</option>
            <option>SOL — Solana</option>
          </select>
          <input
            type="text"
            inputMode="decimal"
            placeholder={tradeMode === "buy" ? "Amount in NGN" : "Amount in crypto"}
            className="flex-1 bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3"
          />
          <button
            className={`sm:w-32 py-3 font-semibold rounded-xl transition-all active:scale-[0.98] ${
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