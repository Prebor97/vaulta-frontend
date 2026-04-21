import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav className="border-b border-vaulta-border bg-vaulta-bg2 sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-vaulta-accent rounded-2xl flex items-center justify-center text-white font-bold text-2xl font-mono">
              V
            </div>
            <span className="text-2xl font-semibold tracking-tight">Vaulta</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-vaulta-accent transition-colors">Product</a>
            <a href="#" className="hover:text-vaulta-accent transition-colors">Features</a>
            <a href="#" className="hover:text-vaulta-accent transition-colors">For Business</a>
            <a href="#" className="hover:text-vaulta-accent transition-colors">Docs</a>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="px-6 py-2.5 text-sm font-medium hover:text-vaulta-text transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="px-6 py-2.5 bg-vaulta-accent hover:bg-blue-500 text-white text-sm font-semibold rounded-2xl transition-all active:scale-95"
            >
              Get started free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-screen-2xl mx-auto px-8 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-vaulta-accent-dim border border-vaulta-accent text-vaulta-accent text-sm font-mono px-5 py-2 rounded-3xl mb-6">
          <div className="w-2 h-2 bg-vaulta-green rounded-full animate-pulse"></div>
          Live in Nigeria • Expanding across Africa
        </div>

        <h1 className="text-6xl md:text-7xl font-semibold leading-none tracking-tighter max-w-4xl mx-auto">
          The all-in-one fintech platform for Africa
        </h1>

        <p className="mt-6 text-xl text-vaulta-text2 max-w-2xl mx-auto">
          Hold multiple currencies, send money instantly, pay bills, save with interest, trade crypto, and get virtual cards — all in one secure app.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Link
            href="/register"
            className="px-10 py-4 bg-vaulta-accent hover:bg-blue-500 text-white font-semibold text-lg rounded-3xl transition-all active:scale-95 shadow-xl shadow-vaulta-accent-dim"
          >
            Create Free Account
          </Link>

          <Link
            href="/login"
            className="px-10 py-4 border border-vaulta-border hover:border-vaulta-border2 font-medium text-lg rounded-3xl transition-colors"
          >
            Log in
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-8 text-sm text-vaulta-text3 flex-wrap">
          <div>✅ No monthly fees</div>
          <div>✅ Instant domestic transfers</div>
          <div>✅ Bank-level security (256-bit)</div>
        </div>
      </section>

      {/* Preview Teaser */}
      <div className="max-w-screen-2xl mx-auto px-8 pb-24">
        <div className="bg-vaulta-bg2 border border-vaulta-border rounded-3xl overflow-hidden shadow-2xl">
          <div className="bg-vaulta-bg aspect-video flex items-center justify-center text-vaulta-text3 text-2xl font-mono border-b border-vaulta-border">
            Dashboard Preview (Next Step)
          </div>
        </div>
      </div>
      <div className="text-center mt-8">
          <a href="/dashboard" className="text-vaulta-accent hover:underline text-sm">
            → View Demo Dashboard (Click here)
          </a>
      </div>
      <footer className="border-t border-vaulta-border py-12 text-center text-vaulta-text3 text-sm">
        © 2026 Vaulta. All rights reserved. • Built for speed and security.
      </footer>
    </>
  );
}