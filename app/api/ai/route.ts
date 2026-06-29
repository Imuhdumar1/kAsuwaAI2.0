import { NextResponse } from 'next/server';
import { detectLanguage } from '@/lib/business';

function buildFallbackAnswer(prompt: string, language: 'hausa' | 'english' | 'mixed') {
  const normalized = prompt.toLowerCase();

  if (normalized.includes('who owes') || normalized.includes('owes me')) {
    return language === 'hausa'
      ? 'Na iya taimaka ka bincika masu bashi a cikin dashboard da tsara rahoton bashi.'
      : 'I can help you review the highest debtors from the dashboard and summarize them for you.';
  }

  if (normalized.includes('collect') || normalized.includes('collected')) {
    return language === 'hausa'
      ? 'Zan duba adadin da aka karba a wannan mako da kuma rahoton bashi.'
      : 'I will review your collections and summarize the totals for the current period.';
  }

  return language === 'hausa'
    ? 'Na fahimci tambayarka. Aiki na na ci gaba da inganta wannan fasalin don tallafawa kasuwancin ka da harshen Hausa da Ingilishi.'
    : 'I understand your question. This AI assistant is being expanded to support debt summaries, reminders, and multilingual business advice.';
}

export async function POST(request: Request) {
  const body = await request.json();
  const prompt = typeof body?.prompt === 'string' ? body.prompt : '';
  const language = detectLanguage(prompt) as 'hausa' | 'english' | 'mixed';

  if (process.env.GEMINI_API_KEY) {
    try {
      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + process.env.GEMINI_API_KEY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are KasuwaAI, a helpful assistant for traders. Answer in ${language === 'hausa' ? 'Hausa' : 'English'}. Prompt: ${prompt}` }] }]
        })
      });

      if (response.ok) {
        const payload = await response.json();
        const answer = payload?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
        if (answer) {
          return NextResponse.json({ answer, language });
        }
      }
    } catch {
      // fall back to local heuristic answer
    }
  }

  return NextResponse.json({ answer: buildFallbackAnswer(prompt, language), language });
}
