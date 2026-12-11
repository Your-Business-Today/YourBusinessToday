import { describe, expect, it } from 'vitest';
import { deadlinesToWarnOf, isDueSoon, withMarks } from './deadlineMarks';
import { validateMarkedDeadline } from './validateMarkedDeadline';
import type { CompanyDeadline } from './companyDeadline';

const today = '2026-12-11';

function deadlineDue(dueOn: string): CompanyDeadline {
	return {
		key: 'vat_return_2026-11-30',
		title: 'VAT return and payment to HMRC',
		dueOn,
		detail: '',
		isOverdue: false,
		isDone: false,
		origin: 'worked_out',
		sourceUrl: 'https://www.gov.uk/submit-vat-return',
		ruleCheckedOn: '2026-12-11'
	};
}

describe('warning of a deadline and marking it done', () => {
	it('counts a deadline within 14 days, or past, as due soon, and one further off as not', () => {
		expect(isDueSoon(deadlineDue('2026-12-25'), today)).toBe(true);
		expect(isDueSoon(deadlineDue('2026-12-01'), today)).toBe(true);
		expect(isDueSoon(deadlineDue('2026-12-26'), today)).toBe(false);
	});

	it('stops warning of a deadline once it is marked done', () => {
		const deadline = deadlineDue('2026-12-20');
		const marks = [{ deadlineKey: deadline.key, dueOn: deadline.dueOn, warnedOn: null, isDone: true }];
		const [marked] = withMarks([deadline], marks);
		expect(marked.isDone).toBe(true);
		expect(deadlinesToWarnOf([marked], marks, today)).toEqual([]);
	});

	it('warns once: a deadline already warned of is not warned of again', () => {
		const deadline = deadlineDue('2026-12-20');
		expect(deadlinesToWarnOf([deadline], [], today)).toEqual([deadline]);
		const warned = [{ deadlineKey: deadline.key, dueOn: deadline.dueOn, warnedOn: today, isDone: false }];
		expect(deadlinesToWarnOf([deadline], warned, today)).toEqual([]);
	});

	it('takes a deadline to mark by its key and day, and refuses anything else by name', () => {
		expect(validateMarkedDeadline({ deadlineKey: 'annual_accounts', dueOn: '2027-12-31' })).toEqual({ deadlineKey: 'annual_accounts', dueOn: '2027-12-31' });
		expect(validateMarkedDeadline({ deadlineKey: '', dueOn: '2027-12-31' })).toContain('deadlineKey is 1 to 80');
		expect(validateMarkedDeadline({ deadlineKey: 'annual_accounts', dueOn: '31/12/2027' })).toContain('dueOn is');
	});
});
