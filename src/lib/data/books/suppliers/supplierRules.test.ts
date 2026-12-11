import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hasBillDetails, readBillDetails } from './billInput';
import { readNewSupplier, changedSettingsOf } from './supplierInput';
import { supplierGroups, supplierLimits, supplierRefusals } from './supplierRules';
import { describeSupplierWithBills } from './describeSuppliers';

describe('a supplier put on the register', () => {
	it('keeps its name, group and email, in the suppliers group when none is given', () => {
		expect(readNewSupplier({ name: ' Screwfix ', email: 'accounts@screwfix.example' })).toEqual({ name: 'Screwfix', group: 'suppliers', email: 'accounts@screwfix.example' });
	});

	it.each([
		[{ name: '' }, supplierRefusals.nameMissing],
		[{ name: 'x'.repeat(supplierLimits.longestName + 1) }, supplierRefusals.nameTooLong],
		[{ name: 'Screwfix', group: 'friends' }, supplierRefusals.groupNotKnown]
	])('is refused with the field and its limit', (fields, refusal) => {
		expect(readNewSupplier(fields)).toBe(refusal);
	});

	it('keeps what is there for anything a change leaves out', () => {
		expect(changedSettingsOf({ group: 'labour' }, { group: 'suppliers', email: 'a@b.example' })).toEqual({ group: 'labour', email: 'a@b.example' });
	});
});

describe('the bill behind a cost', () => {
	it('is kept only when a detail is given', () => {
		expect(hasBillDetails({ supplier: 'Screwfix' })).toBe(false);
		expect(hasBillDetails({ reference: 'INV-1' })).toBe(true);
	});

	it('keeps its reference, due day and link', () => {
		expect(readBillDetails({ reference: 'INV-1', dueOn: '2026-12-31', fileUrl: 'https://drive.example/inv-1.pdf' })).toEqual({
			reference: 'INV-1',
			dueOn: '2026-12-31',
			fileUrl: 'https://drive.example/inv-1.pdf'
		});
	});

	it('refuses a link that is not https, and a day that is not one', () => {
		expect(readBillDetails({ fileUrl: 'http://drive.example/inv-1.pdf' })).toBe(supplierRefusals.fileUrlNotSecure);
		expect(readBillDetails({ dueOn: '31/12/2026' })).toBe('dueOn is a date written as 2026-11-30.');
	});
});

describe('a supplier read with its bills', () => {
	it('names each bill with its reference, due day and whether it is paid', () => {
		const bill = { expenseId: 'cost', expenseDate: '2026-12-01', description: 'Screws', amount: 12.5, paidOn: null, reference: 'INV-1', dueOn: '2026-12-31', fileUrl: '' };
		const supplier = { id: 'screwfix', name: 'Screwfix', group: 'suppliers', email: '', bills: [bill], billCount: 1, owed: 12.5 } as const;
		expect(describeSupplierWithBills({ ...supplier, bills: [bill] })).toBe(
			'Screwfix (Suppliers; id screwfix): 1 bill, £12.50 owed\n- 1 Dec 2026 Screws: £12.50, ref INV-1, due 31 Dec 2026, unpaid (cost id cost)'
		);
	});
});

describe('0341 holds the same lists and limits as the door', () => {
	const migration = readFileSync('migrations/0341_books_suppliers_and_bills.sql', 'utf8');

	it('allows the same groups, and the same longest reference, email and link', () => {
		expect(migration).toContain(`supplier_group in (${supplierGroups.map((group) => `'${group}'`).join(', ')})`);
		expect(migration).toContain(`char_length(reference) <= ${supplierLimits.longestReference}`);
		expect(migration).toContain(`char_length(email) <= ${supplierLimits.longestEmail}`);
		expect(migration).toContain(`char_length(file_url) <= ${supplierLimits.longestFileUrl}`);
	});
});
