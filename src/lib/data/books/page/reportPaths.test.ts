import { describe, expect, it } from 'vitest';
import { booksReportsPathOf, reportDownloadPathOf, reportPathOf } from './reportPaths';

describe('reportPaths', () => {
	it('carries only the days a person asked for', () => {
		expect(booksReportsPathOf('org', { periodStart: null, periodEnd: null })).toBe('/organisations/org/books/reports');
		expect(reportPathOf('org', 'trial-balance', { periodStart: null, periodEnd: '2026-11-30' })).toBe('/organisations/org/books/reports/trial-balance?periodEnd=2026-11-30');
		expect(reportDownloadPathOf('org', 'aged-debts', { periodStart: '2026-11-01', periodEnd: '2026-11-30' })).toBe(
			'/organisations/org/books/reports/aged-debts/download?periodStart=2026-11-01&periodEnd=2026-11-30'
		);
	});
});
