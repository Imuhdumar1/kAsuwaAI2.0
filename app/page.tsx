const navItems = [
  ['Auth', '/auth'],
  ['Dashboard', '/dashboard'],
  ['Record sale', '/record-sale'],
  ['Payments', '/payments'],
  ['Insights', '/insights'],
  ['AI chat', '/chat'],
  ['Profile', '/profile']
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 py-20 text-center">
      <div className="max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-emerald-400">KasuwaAI</p>
        <h1 className="text-4xl font-semibold text-white sm:text-6xl">AI-powered debt management for market traders</h1>
        <p className="mt-6 text-lg text-slate-300">
          The application now includes authentication entry points, live dashboard summaries, sales capture, payment workflow, AI assistance, insights, and profile management.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="/auth" className="rounded-full bg-emerald-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-emerald-400">Get started</a>
          <a href="/dashboard" className="rounded-full border border-white/10 px-6 py-3 font-medium text-white transition hover:bg-white/10">View dashboard</a>
        </div>

        <div className="mt-10 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition hover:border-emerald-400/40 hover:bg-slate-900">
              <p className="font-medium text-white">{label}</p>
              <p className="mt-1 text-sm text-slate-400">Open {label.toLowerCase()}</p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
