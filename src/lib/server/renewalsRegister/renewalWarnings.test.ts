import { describe, expect, it } from 'vitest';
import { renewalDeadlineKey, renewalWarnings } from './renewalWarnings';
import type { RenewalEntry } from '$lib/data/renewalsRegister/renewalEntry';
import type { DatedOrganisation } from '$lib/server/companyDeadlines/refreshCompanyDates';

const organisation = { id: 'organisation', name: 'Acme Ltd' } as DatedOrganisation;
const today = '2026-12-12';
const row = (id: string, expiresOn: string, changes: Partial<RenewalEntry> = {}): RenewalEntry => ({
	id,
	kind: 'insurance',
	title: 'Public liability',
	holder: 'ours',
	supplierName: '',
	expiresOn,
	ownerAccountId: 'amy',
	documentId: null,
	renewsId: null,
	isCleared: false,
	...changes
});
const ground = (entries: RenewalEntry[], warnedKeys: string[] = []) => ({
	organisation,
	entries,
	marks: warnedKeys.map((deadlineKey) => ({ deadlineKey, dueOn: '2027-01-01', warnedOn: today, isDone: false })),
	managers: ['manager'],
	today
});

describe("the register's warnings", () => {
	it("warns the row's owner of a row expiring within 30 days, with its expiry as the to-do's day", () => {
		const [warning] = renewalWarnings(ground([row('soon', '2027-01-01'), row('far', '2027-06-01')]));
		expect(warning.ownerAccountIds).toEqual(['amy']);
		expect(warning.mark).toEqual({ deadlineKey: 'renewal:soon', dueOn: '2027-01-01' });
		const { todo } = warning;
		expect(todo.dueDate).toBe('2027-01-01');
		expect(todo.title).toContain('Public liability');
	});

	it('warns once: a row already warned of at that expiry is not warned again', () => {
		expect(renewalWarnings(ground([row('soon', '2027-01-01')], [renewalDeadlineKey({ id: 'soon' })]))).toEqual([]);
	});

	it("warns the managers when the row's owner has left", () => {
		const [warning] = renewalWarnings(ground([row('soon', '2027-01-01', { ownerAccountId: null })]));
		expect(warning.ownerAccountIds).toEqual(['manager']);
	});

	it('stays silent for a row renewed or cleared', () => {
		const entries = [row('old', '2026-12-20'), row('new', '2027-12-20', { renewsId: 'old' }), row('gone', '2026-11-01', { isCleared: true })];
		expect(renewalWarnings(ground(entries))).toEqual([]);
	});
});
