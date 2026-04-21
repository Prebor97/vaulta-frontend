// app/login/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-vaulta-bg flex items-center justify-center p-4 sm:p-6">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,110,247,1) 1px,transparent 1px),linear-gradient(90deg,rgba(79,110,247,1) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative w-full max-w-sm sm:max-w-md animate-fade-up">
        {/* Logo */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <Link href="/" className="flex flex-col items-center gap-3">
            <Image
              src="/vaulta_logo.png"
              alt="Vaulta"
              width={56}
              height={56}
              className="object-contain"
            />
            <span className="text-2xl font-semibold tracking-tight">Vaulta</span>
          </Link>
        </div>

        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-2xl p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-xl sm:text-2xl font-semibold">Welcome back</h1>
            <p className="text-vaulta-text3 text-sm mt-1">Sign in to continue to your account</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-vaulta-text3 block mb-1.5">Email address</label>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@email.com"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs text-vaulta-text3">Password</label>
                <Link href="#" className="text-xs text-vaulta-accent hover:underline">Forgot?</Link>
              </div>
              <input
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
              />
            </div>

            <button
              type="button"
              className="w-full py-3.5 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold rounded-xl transition-all active:scale-[0.98] text-sm sm:text-base"
            >
              Sign in →
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-5 sm:my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-vaulta-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-vaulta-bg2 text-xs text-vaulta-text3">or</span>
            </div>
          </div>

          <button className="w-full py-3 border border-vaulta-border hover:bg-vaulta-bg3 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <span>🔐</span> Biometric / Passkey
          </button>

          <p className="text-center text-vaulta-text3 text-xs mt-5 sm:mt-6">
            No account?{" "}
            <Link href="/register" className="text-vaulta-accent hover:underline font-medium">
              Create one free →
            </Link>
          </p>
        </div>

        <p className="text-center text-vaulta-text3 text-xs mt-5">
          Protected by 256-bit encryption 🔒
        </p>
      </div>
    </div>
  );
}