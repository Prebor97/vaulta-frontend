// app/dashboard/savings/page.tsx
"use client";

import { useState } from "react";

export default function SavingsPage() {
  const [showModal, setShowModal] = useState(false);

  const plans = [
    { id: 1, name: "Vacation 2026",  amount: "1,250,000", rate: "8.5%", maturity: "Oct 18, 2026", progress: 65,  status: "active"  },
    { id: 2, name: "Emergency Fund", amount: "850,000",   rate: "7.2%", maturity: "Jul 12, 2026", progress: 100, status: "matured" },
  ];

  const rates = [
    { label: "30–90 days",  rate: "6.5%" },
    { label: "91–365 days", rate: "8.1%" },
    { label: "1+ years",    rate: "9.5%" },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-5 animate-fade-up">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Savings</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Lock funds, earn interest, hit your goals</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-vaulta-green hover:bg-green-500 text-black text-xs sm:text-sm font-semibold rounded-xl transition-all active:scale-95 shrink-0"
        >
          <span>+</span> New Plan
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
          <p className="text-[10px] sm:text-xs text-vaulta-text3 uppercase tracking-wider font-medium mb-2">Total Locked</p>
          <p className="text-xl sm:text-3xl font-semibold num">₦2,100,000</p>
          <p className="text-vaulta-green text-xs mt-1.5">+₦48,750 earned</p>
        </div>
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
          <p className="text-[10px] sm:text-xs text-vaulta-text3 uppercase tracking-wider font-medium mb-2">Avg. Rate</p>
          <p className="text-xl sm:text-3xl font-semibold num">8.1%</p>
          <p className="text-vaulta-text3 text-xs mt-1.5">p.a. all plans</p>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
          <p className="text-[10px] sm:text-xs text-vaulta-text3 uppercase tracking-wider font-medium mb-2">Matured Plans</p>
          <p className="text-xl sm:text-3xl font-semibold text-vaulta-green num">1</p>
          <p className="text-vaulta-text3 text-xs mt-1.5">Ready to withdraw</p>
        </div>
      </div>

      {/* Plans */}
      <div>
        <h3 className="text-xs font-semibold text-vaulta-text3 uppercase tracking-wider mb-3">Your Plans</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-6 card-hover-green"
            >
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <div className="font-semibold">{plan.name}</div>
                  <div className="text-xs text-vaulta-text3 mt-0.5">Matures {plan.maturity}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl sm:text-2xl font-semibold num">₦{plan.amount}</div>
                  <div className="text-vaulta-green text-xs">{plan.rate} p.a.</div>
                </div>
              </div>

              <div className="mb-5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-vaulta-text3">Progress</span>
                  <span className={plan.progress === 100 ? "text-vaulta-green" : "text-vaulta-text2"}>{plan.progress}%</span>
                </div>
                <div className="h-1.5 bg-vaulta-bg3 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-vaulta-green rounded-full transition-all"
                    style={{ width: `${plan.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                {plan.status === "matured" ? (
                  <button className="flex-1 py-2.5 bg-vaulta-green text-black text-sm font-semibold rounded-xl hover:bg-green-500 transition-colors active:scale-[0.98]">
                    Withdraw Funds
                  </button>
                ) : (
                  <button className="flex-1 py-2.5 border border-vaulta-border hover:bg-vaulta-bg3 text-sm rounded-xl transition-colors">
                    Early Withdraw
                  </button>
                )}
                <button className="flex-1 py-2.5 border border-vaulta-border hover:bg-vaulta-bg3 text-sm rounded-xl transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rate tiers */}
      <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-4 sm:p-5">
        <h3 className="text-xs font-semibold text-vaulta-text3 uppercase tracking-wider mb-4">Interest Rate Tiers</h3>
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {rates.map((r, i) => (
            <div key={i} className="bg-vaulta-bg3 border border-vaulta-border rounded-xl p-3 sm:p-5 text-center">
              <div className="text-[10px] sm:text-xs text-vaulta-text3 mb-2">{r.label}</div>
              <div className="text-2xl sm:text-3xl font-semibold text-vaulta-green num">{r.rate}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Create modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-vaulta-bg2 border border-vaulta-border rounded-t-3xl sm:rounded-2xl w-full sm:max-w-md p-6">
            {/* drag handle on mobile */}
            <div className="w-10 h-1 bg-vaulta-border2 rounded-full mx-auto mb-5 sm:hidden" />
            <h3 className="font-semibold text-lg sm:text-xl mb-5">Create Savings Plan</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">Plan Name</label>
                <input type="text" placeholder="e.g. New Car Fund" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Amount (₦)</label>
                  <input type="text" inputMode="numeric" placeholder="500,000" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm num focus:outline-none placeholder-vaulta-text3" />
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Duration (days)</label>
                  <input type="number" inputMode="numeric" placeholder="180" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm num focus:outline-none placeholder-vaulta-text3" />
                </div>
              </div>
              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">Transaction PIN</label>
                <input type="password" maxLength={4} inputMode="numeric" placeholder="••••" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-2xl num tracking-widest focus:outline-none" />
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 border border-vaulta-border hover:bg-vaulta-bg3 rounded-xl text-sm font-medium transition-colors">
                  Cancel
                </button>
                <button
                  onClick={() => { alert("Plan created! 🎉"); setShowModal(false); }}
                  className="flex-1 py-3 bg-vaulta-green hover:bg-green-500 text-black font-semibold rounded-xl transition-colors active:scale-[0.98]"
                >
                  Lock Funds
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}