export interface DebtRecord {
  id: string;
  customerName: string;
  amount: number;
  paid: number;
  dueDate: string;
  status: 'active' | 'paid' | 'overdue';
}

export function calculateBalance(amount: number, paid: number) {
  return Math.max(0, amount - paid);
}

export function buildDashboardSummary(debts: DebtRecord[]) {
  const outstandingBalance = debts
    .filter((debt) => debt.status !== 'paid')
    .reduce((sum, debt) => sum + calculateBalance(debt.amount, debt.paid), 0);

  return {
    outstandingBalance,
    customerCount: debts.length,
    recentDebts: debts.filter((debt) => debt.status !== 'paid').slice(0, 5),
    todaysFollowUps: debts.filter((debt) => debt.dueDate === '2026-06-29').length,
    collections: debts.filter((debt) => debt.paid > 0).reduce((sum, debt) => sum + debt.paid, 0)
  };
}

export function detectLanguage(text: string) {
  const normalized = text.toLowerCase();
  const hasHausa = /(ina|bukat|naira|sana|ya|waye|kudin|sallam|barka|wani|wannan|mai|nawa|yaya|za|ce|tana|muna)/.test(normalized);
  const englishWordMatches = normalized.match(/\b(owes|me|today|debt|customer|product|paid|amount|balance|due|reminder|sale|bought|sold|price|quantity|name|phone|business|account|record|payment|follow|up|collect|owe|with|for|and|at|from|this|that|is|are)\b/g) ?? [];
  const hasEnglish = englishWordMatches.length >= 2 || /([a-z]+\s+[a-z]+)/.test(normalized);

  if (hasHausa && hasEnglish) return 'mixed';
  if (hasHausa) return 'hausa';
  return 'english';
}

export function extractIntentFromText(text: string) {
  const customerName = text.match(/([A-Z][a-z]+|[A-Z][a-z]+\s+[A-Z][a-z]+)/)?.[0] ?? 'customer';
  const products = text.match(/([a-z]+)(?= at| for| and)/g) ?? ['product'];
  const amountPaid = Number(text.match(/paid\s+(\d+)/)?.[1] ?? 0);

  return { customerName, products, amountPaid };
}
