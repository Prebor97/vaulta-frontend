// app/dashboard/transfers/page.tsx
"use client";

import { useState } from "react";

export default function TransfersPage() {
  const [mode, setMode] = useState<"domestic" | "international">("domestic");
  const [recipientType, setRecipientType] = useState<"vaulta" | "bank">("vaulta");

  const recent = [
    { name: "Adaora Eze",     handle: "@adaora",         amount: "₦45,000",  time: "2 mins ago" },
    { name: "Emeka Obi",      handle: "0801 234 5678",   amount: "₦120,000", time: "Yesterday" },
    { name: "Fatima Musa",    handle: "Access Bank",     amount: "₦18,500",  time: "Apr 19" },
  ];

  return (
    <div className="max-w-screen-xl mx-auto space-y-6 animate-fade-up">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Transfers</h1>
          <p className="text-vaulta-text2 text-sm mt-1">Send money to wallets or any Nigerian bank account</p>
        </div>
        {/* Toggle */}
        <div className="flex bg-vaulta-bg3 border border-vaulta-border rounded-xl p-1">
          {(["domestic", "international"] as const).map(t => (
            <button
              key={t}
              onClick={() => setMode(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === t ? "bg-vaulta-bg2 text-vaulta-text shadow-sm" : "text-vaulta-text2 hover:text-vaulta-text"
              }`}
            >
              {t === "domestic" ? "Domestic" : "International"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Form */}
        <div className="lg:col-span-7 bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6">
          <h3 className="font-semibold mb-5">
            {mode === "domestic" ? "Send Money" : "International Wire Transfer"}
          </h3>

          {mode === "domestic" ? (
            <div className="space-y-5">
              {/* Recipient type */}
              <div className="flex gap-2">
                {(["vaulta", "bank"] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setRecipientType(type)}
                    className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-all ${
                      recipientType === type
                        ? "border-vaulta-accent bg-vaulta-accent-dim text-vaulta-accent"
                        : "border-vaulta-border text-vaulta-text2 hover:border-vaulta-border2"
                    }`}
                  >
                    {type === "vaulta" ? "Vaulta User" : "Bank Account"}
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">
                  {recipientType === "vaulta" ? "Email or @username" : "Account Number"}
                </label>
                <input
                  type="text"
                  placeholder={recipientType === "vaulta" ? "chidi@vaulta.io or @chidi" : "0801 234 5678"}
                  className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
                />
              </div>

              {recipientType === "bank" && (
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Bank</label>
                  <select className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2">
                    <option>Access Bank</option>
                    <option>GT Bank</option>
                    <option>Zenith Bank</option>
                    <option>First Bank</option>
                    <option>UBA</option>
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Amount (₦)</label>
                  <input
                    type="text"
                    placeholder="50,000"
                    className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-2xl font-semibold num focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">PIN</label>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="••••"
                    className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-2xl num tracking-widest focus:outline-none focus:border-vaulta-border2 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">Note (optional)</label>
                <input
                  type="text"
                  placeholder="Payment for services..."
                  className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
                />
              </div>

              {/* Fee info */}
              <div className="flex items-center justify-between py-3 px-4 bg-vaulta-bg3 rounded-xl text-sm">
                <span className="text-vaulta-text3">Transfer fee</span>
                <span className="text-vaulta-green font-medium">Free (Vaulta to Vaulta)</span>
              </div>

              <button className="w-full py-4 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold rounded-xl transition-all active:scale-[0.98]">
                Send Transfer →
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center gap-3 bg-vaulta-bg3 border border-vaulta-border rounded-xl p-4">
                <div className="w-9 h-9 bg-blue-500/10 rounded-xl flex items-center justify-center text-vaulta-accent font-bold">$</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">USD Wallet</div>
                  <div className="text-xs text-vaulta-text3 num">$1,284.75 available</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Recipient Name</label>
                  <input type="text" placeholder="Full name" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3" />
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Country</label>
                  <select className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2">
                    <option>🇬🇧 United Kingdom</option>
                    <option>🇺🇸 United States</option>
                    <option>🇪🇺 Europe</option>
                    <option>🇨🇦 Canada</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">IBAN / Account Number</label>
                <input type="text" placeholder="GB29NWBK60161331926819" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">SWIFT / BIC</label>
                  <input type="text" placeholder="NWBKGB2L" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3" />
                </div>
                <div>
                  <label className="text-xs text-vaulta-text3 block mb-1.5">Amount (USD)</label>
                  <input type="text" placeholder="250.00" className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-2xl font-semibold num focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3" />
                </div>
              </div>
              <div className="flex items-center justify-between py-3 px-4 bg-vaulta-bg3 rounded-xl text-sm">
                <span className="text-vaulta-text3">Wire fee</span>
                <span className="text-vaulta-amber font-medium">$15.00 flat</span>
              </div>
              <button className="w-full py-4 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold rounded-xl transition-all active:scale-[0.98]">
                Initiate Wire Transfer →
              </button>
            </div>
          )}
        </div>

        {/* Side */}
        <div className="lg:col-span-5 space-y-4">
          {/* Verify */}
          <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
            <h4 className="text-sm font-semibold mb-3">Verify Account Name</h4>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Account number"
                className="flex-1 bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3"
              />
              <button className="px-5 bg-vaulta-bg3 hover:bg-vaulta-bg4 border border-vaulta-border rounded-xl text-sm font-medium transition-colors">
                Verify
              </button>
            </div>
          </div>

          {/* Recent */}
          <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-5">
            <h4 className="text-sm font-semibold mb-4">Recent Transfers</h4>
            <div className="space-y-1">
              {recent.map((r, i) => (
                <button
                  key={i}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-vaulta-bg3 transition-colors text-left"
                >
                  <div className="w-8 h-8 bg-vaulta-bg3 rounded-xl flex items-center justify-center text-xs font-bold shrink-0">
                    {r.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{r.name}</div>
                    <div className="text-xs text-vaulta-text3">{r.handle}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm num text-vaulta-text2">{r.amount}</div>
                    <div className="text-xs text-vaulta-text3">{r.time}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}