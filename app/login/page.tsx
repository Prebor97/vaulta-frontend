// app/login/page.tsx
import Link from "next/link";

export default function LoginPage() {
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
          <h1 className="text-3xl font-semibold text-center mb-2">Welcome back</h1>
          <p className="text-vaulta-text2 text-center mb-8">Sign in to continue</p>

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
                placeholder="Enter your password"
                className="w-full bg-vaulta-bg3 border border-vaulta-border rounded-2xl px-5 py-4 focus:outline-none focus:border-vaulta-accent"
              />
            </div>

            <div className="flex justify-between text-sm">
              <Link href="#" className="text-vaulta-accent hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="button"
              className="w-full py-5 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold text-xl rounded-3xl transition-all active:scale-[0.97]"
            >
              Log in
            </button>
          </form>

          <p className="text-center text-vaulta-text3 text-sm mt-8">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-vaulta-accent hover:underline">
              Create one free
            </Link>
          </p>
        </div>

        {/* Back to home */}
        <div className="text-center mt-8">
          <Link href="/" className="text-vaulta-text3 hover:text-vaulta-text text-sm flex items-center justify-center gap-2">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}