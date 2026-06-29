import { describe, expect, it } from 'vitest';
import { buildDashboardSummary, calculateBalance, detectLanguage, extractIntentFromText } from '../business';

describe('business logic', () => {
  it('calculates remaining balance after payments', () => {
    expect(calculateBalance(50000, 15000)).toBe(35000);
  });

  it('builds a dashboard summary from debt records', () => {
    const summary = buildDashboardSummary([
      { id: '1', customerName: 'Musa', amount: 50000, paid: 15000, dueDate: '2026-07-01', status: 'active' },
      { id: '2', customerName: 'Aisha', amount: 30000, paid: 30000, dueDate: '2026-06-30', status: 'paid' }
    ]);

    expect(summary.outstandingBalance).toBe(35000);
    expect(summary.customerCount).toBe(2);
    expect(summary.recentDebts).toHaveLength(1);
  });

  it('detects Hausa and mixed language inputs', () => {
    expect(detectLanguage('Ina bukatan reminder')).toBe('hausa');
    expect(detectLanguage('Musa owes me 5000 naira today')).toBe('mixed');
  });

  it('extracts key intent from a sale note', () => {
    const result = extractIntentFromText('Musa bought 3 rice at 5000 and paid 10000');

    expect(result.customerName).toBe('Musa');
    expect(result.products).toContain('rice');
    expect(result.amountPaid).toBe(10000);
  });
});
