// app/register/page.tsx
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-vaulta-bg flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-vaulta-accent rounded-2xl flex items-center justify-center text-white font-bold text-3xl font-mono">
              V
            </div>
            <span className="text-3xl font-semibold tracking-tight">Vaulta</span>
          </div>
        </div>

        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-3xl p-8">
          <h1 className="text-3xl font-semibold text-center mb-2">Create your account</h1>
          <p className="text-vaulta-text2 text-center mb-8">Get started in under 60 seconds</p>

          <form className="space-y-6">
            <div>
              <label className="text-vaulta-text3 text-sm block mb-2">Email address</label>
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-2xl px-5 py-4 focus:outline-none focus:border-vaulta-accent"
              />
            </div>

            <div>
              <label className="text-vaulta-text3 text-sm block mb-2">Password</label>
              <input
                type="password"
                placeholder="Min 8 characters"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-2xl px-5 py-4 focus:outline-none focus:border-vaulta-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-vaulta-text3 text-sm block mb-2">Phone number</label>
                <input
                  type="tel"
                  placeholder="+234 801 234 5678"
                  className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-2xl px-5 py-4 focus:outline-none focus:border-vaulta-accent"
                />
              </div>
              <div>
                <label className="text-vaulta-text3 text-sm block mb-2">Country</label>
                <select className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-2xl px-5 py-4 focus:outline-none focus:border-vaulta-accent">
                  <option value="NG">🇳🇬 Nigeria</option>
                  <option value="GB">🇬🇧 United Kingdom</option>
                  <option value="US">🇺🇸 United States</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-vaulta-text3 text-sm block mb-2">Referral code (optional)</label>
              <input
                type="text"
                placeholder="e.g. FRIEND2025"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-2xl px-5 py-4 focus:outline-none focus:border-vaulta-accent"
              />
            </div>

            <button
              type="button"
              className="w-full py-5 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold text-xl rounded-3xl transition-all active:scale-[0.97]"
            >
              Create Free Account
            </button>
          </form>

          <p className="text-center text-vaulta-text3 text-sm mt-8">
            Already have an account?{" "}
            <Link href="/login" className="text-vaulta-accent hover:underline">
              Log in
            </Link>
          </p>
        </div>

        <p className="text-center text-vaulta-text3 text-xs mt-8">
          By signing up, you agree to our Terms and Privacy Policy
        </p>
      </div>
    </div>
  );
}