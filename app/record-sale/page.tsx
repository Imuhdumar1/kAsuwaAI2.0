'use client';

import { useEffect, useMemo, useState } from 'react';
import { detectLanguage, extractIntentFromText } from '@/lib/business';
import { getStoredAppState, saveDebt, saveStoredAppState } from '@/lib/storage';
import type { DebtRecord } from '@/lib/types';

declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

export default function RecordSalePage() {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState<'hausa' | 'english' | 'mixed'>('english');
  const [result, setResult] = useState<DebtRecord | null>(null);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const nextLanguage = detectLanguage(text);
    setLanguage(nextLanguage);
  }, [text]);

  const parsed = useMemo(() => {
    const parsedIntent = extractIntentFromText(text);
    return {
      customerName: parsedIntent.customerName,
      products: parsedIntent.products,
      amountPaid: parsedIntent.amountPaid
    };
  }, [text]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;

    const debt: DebtRecord = {
      id: `debt-${Date.now()}`,
      customerName: parsed.customerName,
      amount: 50000,
      paid: parsed.amountPaid,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      status: parsed.amountPaid >= 50000 ? 'paid' : 'active',
      productName: parsed.products[0]
    };

    saveDebt(debt);
    setResult(debt);
  };

  const startVoiceInput = () => {
    const SpeechRecognitionConstructor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionConstructor) {
      setText('Voice input is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognitionConstructor();
    recognition.lang = language === 'hausa' ? 'ha-NG' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join(' ');
      setText(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => {
      setIsListening(false);
      setText('Voice input failed. Please try again.');
    };
    recognition.start();
  };

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Record sale</p>
          <h1 className="text-3xl font-semibold">Capture sales in Hausa, English, or mixed text</h1>
        </header>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <label className="text-sm text-slate-400">Speech or text note</label>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="mt-3 min-h-32 w-full rounded-2xl border border-white/10 bg-slate-900/80 p-4 outline-none"
            placeholder="Example: Musa bought 3 rice at 5000 and paid 10000"
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={startVoiceInput} className="rounded-full bg-emerald-500 px-4 py-2 font-medium text-slate-950">
              {isListening ? 'Listening…' : 'Use voice input'}
            </button>
            <span className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-400">Detected language: {language}</span>
          </div>

          <button type="submit" className="mt-6 rounded-full bg-white px-5 py-3 font-medium text-slate-950">Create sale record</button>
        </form>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Extracted details</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li><span className="font-medium text-white">Customer:</span> {parsed.customerName}</li>
            <li><span className="font-medium text-white">Products:</span> {parsed.products.join(', ')}</li>
            <li><span className="font-medium text-white">Amount paid:</span> ₦{parsed.amountPaid.toLocaleString()}</li>
          </ul>
        </section>

        {result ? (
          <section className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6">
            <h2 className="text-xl font-semibold">Confirmation</h2>
            <p className="mt-2 text-sm text-slate-300">A debt record for {result.customerName} has been saved. Remaining balance: ₦{(result.amount - result.paid).toLocaleString()}</p>
          </section>
        ) : null}
      </div>
    </main>
  );
}
