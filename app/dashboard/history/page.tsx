// app/dashboard/history/page.tsx
"use client";

import { useState } from "react";

export default function HistoryPage() {
  const [filter, setFilter] = useState("all");

  const filters = [
    { key: "all",       label: "All"           },
    { key: "credit",    label: "Credits"        },
    { key: "debit",     label: "Debits"         },
    { key: "bills",     label: "Bills"          },
    { key: "transfers", label: "Transfers"      },
    { key: "crypto",    label: "Crypto"         },
  ];

  const transactions = [
    { type: "credit",    desc: "Salary from TechCorp",        amount: "+₦285,000",  time: "Today • 11:42 AM",   category: "transfers" },
    { type: "debit",     desc: "Transfer to Adaora Eze",      amount: "–₦45,000",  time: "Today • 2 mins ago", category: "transfers" },
    { type: "debit",     desc: "MTN Airtime Recharge",        amount: "–₦2,000",   time: "Apr 20 • 10:15 AM",  category: "bills"     },
    { type: "debit",     desc: "EKEDC Electricity",           amount: "–₦18,500",  time: "Apr 19 • 09:00 AM",  category: "bills"     },
    { type: "credit",    desc: "Crypto Sale — BTC",           amount: "+₦92,450",  time: "Apr 18 • 3:20 PM",   category: "crypto"    },
    { type: "debit",     desc: "Buy USDT",                    amount: "–₦50,000",  time: "Apr 17 • 1:00 PM",   category: "crypto"    },
    { type: "debit",     desc: "GOTV Subscription",           amount: "–₦4,900",   time: "Apr 16 • 8:00 AM",   category: "bills"     },
    { type: "credit",    desc: "International transfer in",   amount: "+£150.00",   time: "Apr 15 • 6:30 PM",   category: "transfers" },
  ];

  const visible = filter === "all" ? transactions : transactions.filter(t => t.category === filter || t.type === filter);

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Transaction History</h1>
        <p className="text-vaulta-text2 text-sm mt-1">Full record of all your account activity</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total In",  val: "+₦377,450",  color: "text-vaulta-green" },
          { label: "Total Out", val: "–₦120,400",  color: "text-vaulta-red" },
          { label: "This Month", val: "₦892,340",   color: "text-vaulta-text" },
          { label: "Transactions", val: "47",       color: "text-vaulta-text" },
        ].map((s, i) => (
          <div key={i} className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4">
            <div className="text-xs text-vaulta-text3 mb-2">{s.label}</div>
            <div className={`text-xl font-semibold num ${s.color}`}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f.key
                ? "bg-vaulta-accent-dim text-vaulta-accent border border-vaulta-accent"
                : "bg-vaulta-bg2 border border-vaulta-border text-vaulta-text2 hover:border-vaulta-border2"
            }`}
          >
            {f.label}
          </button>
        ))}
        <div className="flex-1" />
        <button className="px-4 py-2 rounded-xl text-sm border border-vaulta-border text-vaulta-text2 hover:border-vaulta-border2 transition-colors">
          ⬇ Export CSV
        </button>
      </div>

      {/* Transactions */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 px-5 py-3 text-xs font-semibold text-vaulta-text3 uppercase tracking-wider border-b border-vaulta-border">
          <div className="col-span-1" />
          <div className="col-span-5">Description</div>
          <div className="col-span-3">Date</div>
          <div className="col-span-3 text-right">Amount</div>
        </div>
        {visible.length === 0 ? (
          <div className="py-16 text-center text-vaulta-text3 text-sm">No transactions found</div>
        ) : (
          visible.map((tx, i) => (
            <div key={i} className="grid grid-cols-12 items-center px-5 py-4 border-b border-vaulta-border last:border-none hover:bg-vaulta-bg3 transition-colors">
              <div className="col-span-1">
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs ${
                  tx.type === "credit" ? "bg-vaulta-green-dim text-vaulta-green" : "bg-vaulta-red-dim text-vaulta-red"
                }`}>
                  {tx.type === "credit" ? "↙" : "↗"}
                </div>
              </div>
              <div className="col-span-5">
                <div className="text-sm font-medium">{tx.desc}</div>
                <div className="text-xs text-vaulta-text3 capitalize">{tx.category}</div>
              </div>
              <div className="col-span-3 text-xs text-vaulta-text3">{tx.time}</div>
              <div className={`col-span-3 text-right text-sm font-semibold num ${
                tx.type === "credit" ? "text-vaulta-green" : "text-vaulta-text2"
              }`}>
                {tx.amount}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}