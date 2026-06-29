'use client';

import { useEffect, useMemo, useState } from 'react';
import { buildDashboardSummary, calculateBalance } from '@/lib/business';
import { getStoredAppState } from '@/lib/storage';
import type { DebtRecord } from '@/lib/types';

export default function InsightsPage() {
  const [debts, setDebts] = useState<DebtRecord[]>([]);

  useEffect(() => {
    const state = getStoredAppState();
    setDebts(state.debts);
  }, []);

  const summary = useMemo(() => buildDashboardSummary(debts), [debts]);
  const highestDebtor = useMemo(() => {
    return debts.reduce<DebtRecord | null>((best, debt) => {
      if (!best) return debt;
      return calculateBalance(debt.amount, debt.paid) > calculateBalance(best.amount, best.paid) ? debt : best;
    }, null);
  }, [debts]);

  const collectionRate = debts.length ? Math.round((summary.collections / debts.reduce((sum, debt) => sum + debt.amount, 0)) * 100) : 0;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Insights</p>
          <h1 className="text-3xl font-semibold">Business analytics and debt trends</h1>
        </header>

        <section className="grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Highest debtor</p>
            <p className="mt-2 text-xl font-semibold">{highestDebtor?.customerName ?? 'No data'}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Collection rate</p>
            <p className="mt-2 text-xl font-semibold">{collectionRate}%</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Weekly revenue</p>
            <p className="mt-2 text-xl font-semibold">₦{summary.collections.toLocaleString()}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Monthly revenue</p>
            <p className="mt-2 text-xl font-semibold">₦{(summary.collections * 4).toLocaleString()}</p>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Debt distribution</h2>
          <div className="mt-4 space-y-3">
            {debts.map((debt) => (
              <div key={debt.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <span>{debt.customerName}</span>
                <span className="text-emerald-400">₦{calculateBalance(debt.amount, debt.paid).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
