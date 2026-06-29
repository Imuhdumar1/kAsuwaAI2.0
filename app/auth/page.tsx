export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Authentication</p>
        <h1 className="mt-3 text-3xl font-semibold">Welcome back</h1>
        <p className="mt-3 text-sm text-slate-400">Sign in or create an account to manage debts securely.</p>

        <form className="mt-8 space-y-4">
          <input className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none ring-0" placeholder="Email" />
          <input className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 outline-none ring-0" placeholder="Password" type="password" />
          <button className="w-full rounded-full bg-emerald-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-400">Continue</button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
          <a href="/" className="hover:text-white">Home</a>
          <a href="/dashboard" className="hover:text-white">Dashboard</a>
        </div>
      </div>
    </main>
  );
}
