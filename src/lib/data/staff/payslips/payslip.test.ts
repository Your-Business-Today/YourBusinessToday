import { describe, expect, it } from 'vitest';
import { approvedFilingsByPeriod } from './payslip';

describe('the filing a period’s payslips come from', () => {
	it('is the newest approved filing, even when a newer one waits for approval', () => {
		const filings = [
			{ id: 'v3', payPeriodId: 'november', approvedAt: null },
			{ id: 'v2', payPeriodId: 'november', approvedAt: '2026-11-28T10:00:00Z' },
			{ id: 'v1', payPeriodId: 'november', approvedAt: '2026-11-27T10:00:00Z' },
			{ id: 'v4', payPeriodId: 'december', approvedAt: null }
		];
		const approved = approvedFilingsByPeriod(filings);
		expect(approved.get('november')?.id).toBe('v2');
		expect(approved.has('december')).toBe(false);
	});
});
