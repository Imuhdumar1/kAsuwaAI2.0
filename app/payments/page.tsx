'use client';

import { useEffect, useState } from 'react';
import { getStoredAppState, saveDebt, savePayment } from '@/lib/storage';
import type { DebtRecord, Payment } from '@/lib/types';

export default function PaymentsPage() {
  const [debts, setDebts] = useState<DebtRecord[]>([]);
  const [selectedDebtId, setSelectedDebtId] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const state = getStoredAppState();
    setDebts(state.debts);
    if (state.debts[0]) setSelectedDebtId(state.debts[0].id);
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const debt = debts.find((item) => item.id === selectedDebtId);
    if (!debt || !amount) return;

    const paymentAmount = Number(amount);
    const updatedPaid = debt.paid + paymentAmount;
    const remaining = Math.max(0, debt.amount - updatedPaid);

    const updatedDebt: DebtRecord = {
      ...debt,
      paid: updatedPaid,
      status: remaining === 0 ? 'paid' : 'active'
    };

    const payment: Payment = {
      id: `payment-${Date.now()}`,
      debtId: debt.id,
      amount: paymentAmount,
      paidAt: new Date().toISOString()
    };

    saveDebt(updatedDebt);
    savePayment(payment);
    setDebts((current) => current.map((item) => (item.id === debt.id ? updatedDebt : item)));
    setMessage(`Payment saved. Remaining balance is ₦${remaining.toLocaleString()}.`);
    setAmount('');
  };

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Payments</p>
          <h1 className="text-3xl font-semibold">Record and reconcile payments</h1>
        </header>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <label className="text-sm text-slate-400">Select debt</label>
          <select value={selectedDebtId} onChange={(event) => setSelectedDebtId(event.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3">
            {debts.map((debt) => (
              <option key={debt.id} value={debt.id}>{debt.customerName} — ₦{debt.amount.toLocaleString()}</option>
            ))}
          </select>

          <input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Amount paid" type="number" className="mt-4 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3" />
          <button type="submit" className="mt-6 rounded-full bg-emerald-500 px-5 py-3 font-medium text-slate-950">Record payment</button>
          {message ? <p className="mt-4 text-sm text-emerald-400">{message}</p> : null}
        </form>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Current debts</h2>
          <ul className="mt-4 space-y-3">
            {debts.map((debt) => (
              <li key={debt.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <div>
                  <p className="font-medium">{debt.customerName}</p>
                  <p className="text-sm text-slate-400">Due {debt.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">₦{Math.max(0, debt.amount - debt.paid).toLocaleString()}</p>
                  <p className="text-sm text-emerald-400">{debt.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
