// app/register/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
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
            <h1 className="text-xl sm:text-2xl font-semibold">Create your account</h1>
            <p className="text-vaulta-text3 text-sm mt-1">Get started in under 60 seconds</p>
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
              <label className="text-xs text-vaulta-text3 block mb-1.5">Password</label>
              <input
                type="password"
                autoComplete="new-password"
                placeholder="Min 8 characters"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">Phone number</label>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+234 801 234 5678"
                  className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-vaulta-text3 block mb-1.5">Country</label>
                <select className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2">
                  <option value="NG">🇳🇬 Nigeria</option>
                  <option value="GB">🇬🇧 UK</option>
                  <option value="US">🇺🇸 US</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs text-vaulta-text3 block mb-1.5">
                Referral code{" "}
                <span className="text-vaulta-text3 font-normal">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. FRIEND2025"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vaulta-border2 placeholder-vaulta-text3 transition-colors"
              />
            </div>

            <button
              type="button"
              className="w-full py-3.5 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold rounded-xl transition-all active:scale-[0.98] text-sm sm:text-base"
            >
              Create Free Account →
            </button>
          </div>

          <p className="text-center text-vaulta-text3 text-xs mt-5 sm:mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-vaulta-accent hover:underline font-medium">
              Log in →
            </Link>
          </p>
        </div>

        <p className="text-center text-vaulta-text3 text-xs mt-5">
          By signing up, you agree to our{" "}
          <Link href="#" className="hover:underline">Terms</Link>{" "}
          and{" "}
          <Link href="#" className="hover:underline">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}