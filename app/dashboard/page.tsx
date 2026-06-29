import { buildDashboardSummary } from '@/lib/business';

const sampleDebts = [
  { id: '1', customerName: 'Musa', amount: 50000, paid: 15000, dueDate: '2026-06-29', status: 'active' as const },
  { id: '2', customerName: 'Aisha', amount: 30000, paid: 30000, dueDate: '2026-06-30', status: 'paid' as const }
];

export default function DashboardPage() {
  const summary = buildDashboardSummary(sampleDebts);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Dashboard</p>
            <h1 className="text-3xl font-semibold">KasuwaAI overview</h1>
          </div>
          <a href="/" className="rounded-full border border-white/10 px-4 py-2 text-sm">Back home</a>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          {[
            ['Outstanding balance', `₦${summary.outstandingBalance.toLocaleString()}`],
            ['Customer count', summary.customerCount],
            ['Today follow-ups', summary.todaysFollowUps],
            ['Collections', `₦${summary.collections.toLocaleString()}`]
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-semibold">{value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Recent debts</h2>
          <ul className="mt-4 space-y-3">
            {summary.recentDebts.map((debt) => (
              <li key={debt.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/70 p-3">
                <div>
                  <p className="font-medium">{debt.customerName}</p>
                  <p className="text-sm text-slate-400">Due {debt.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₦{debt.amount.toLocaleString()}</p>
                  <p className="text-sm text-emerald-400">Paid ₦{debt.paid.toLocaleString()}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
