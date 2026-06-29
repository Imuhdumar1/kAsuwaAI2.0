'use client';

import { useEffect, useState } from 'react';
import { getStoredAppState, saveConversation } from '@/lib/storage';
import type { Conversation } from '@/lib/types';

export default function ChatPage() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState('');
  const [history, setHistory] = useState<Conversation[]>([]);

  useEffect(() => {
    const state = getStoredAppState();
    setHistory(state.conversations);
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const payload = await response.json();
      setAnswer(payload.answer);
      const conversation: Conversation = {
        id: `conv-${Date.now()}`,
        prompt,
        answer: payload.answer,
        createdAt: new Date().toISOString()
      };
      saveConversation(conversation);
      setHistory((current) => [conversation, ...current].slice(0, 10));
    } finally {
      setLoading(false);
      setPrompt('');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <header>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">AI assistant</p>
          <h1 className="text-3xl font-semibold">Ask about debts, collections, and overdue customers</h1>
        </header>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} className="min-h-28 w-full rounded-2xl border border-white/10 bg-slate-900/80 p-4" placeholder="Example: Who owes me the most?" />
          <button type="submit" disabled={loading} className="mt-4 rounded-full bg-emerald-500 px-5 py-3 font-medium text-slate-950 disabled:opacity-70">{loading ? 'Thinking…' : 'Ask KasuwaAI'}</button>
        </form>

        {answer ? <section className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6"><p className="whitespace-pre-wrap text-sm text-slate-200">{answer}</p></section> : null}

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Recent questions</h2>
          <ul className="mt-4 space-y-3">
            {history.map((item) => (
              <li key={item.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <p className="font-medium">{item.prompt}</p>
                <p className="mt-1 text-sm text-slate-400">{item.answer}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
