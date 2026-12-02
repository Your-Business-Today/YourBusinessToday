import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { businessDaysAfter, isBusinessDay } from './businessDays';
import { readExitTerms } from './exitTerms';
import { workOutServiceEndDates } from './serviceEndDates';

const scheduleFour = readFileSync('src/lib/server/clientDocuments/documents/exit-and-continuity.md', 'utf8');

const terms = { selfServiceExportDays: 30, finalExportBusinessDays: 10, deletionDaysAfterExport: 30 };

describe('the periods read from a signed Schedule 4', () => {
	it('reads the three periods from the schedule as it is written today', () => {
		expect(readExitTerms(scheduleFour)).toEqual(terms);
	});

	it('reads a period changed in the signed copy, not the one in the template', () => {
		const changed = scheduleFour.replace('Within 10 Business Days of the end', 'Within 15 Business Days of the end');
		expect(readExitTerms(changed)).toEqual({ ...terms, finalExportBusinessDays: 15 });
	});

	it('refuses, naming the section, a schedule whose words do not give a period', () => {
		const reworded = scheduleFour.replace('within 30 days after the final export is delivered', 'promptly');
		expect(readExitTerms(reworded)).toContain('section 3.3');
	});
});

describe('Business Days', () => {
	it('leave out weekends and bank holidays in England', () => {
		expect(isBusinessDay('2026-12-25')).toBe(false);
		expect(isBusinessDay('2026-12-26')).toBe(false);
		expect(isBusinessDay('2026-12-29')).toBe(true);
	});

	it('count ten from the last day of December past the New Year holiday', () => {
		expect(businessDaysAfter('2026-12-31', 10)).toBe('2027-01-15');
	});

	it('cannot be counted into a year whose bank holidays are not listed', () => {
		expect(businessDaysAfter('2028-12-29', 10)).toBeNull();
	});
});

describe('the dates a confirmation commits to', () => {
	const ending = { endsOn: '2026-12-31', noticeOn: '2026-11-30', lastInvoiceOn: '2026-12-01' };

	it('are each worked out from the end date and the signed periods', () => {
		expect(workOutServiceEndDates(ending, terms)).toEqual({
			...ending,
			exportUntil: '2027-01-30',
			finalExportBy: '2027-01-15',
			deletionOn: '2027-02-14',
			accountsCloseOn: '2027-01-30',
			deletionDaysAfterExport: 30
		});
	});

	it('are not worked out when the final export would fall past the listed bank holidays', () => {
		expect(workOutServiceEndDates({ ...ending, endsOn: '2028-12-29' }, terms)).toContain('2028');
	});
});
