import { describe, expect, it } from 'vitest';
import { renewalEntryLimits } from './renewalEntryRules';
import { validateRenewalEntry } from './validateRenewalEntry';

const ourInsurance = { kind: 'insurance', title: 'Public liability', holder: 'ours', supplierName: '', expiresOn: '2027-03-31', owner: 'Amy', documentId: '' };

describe('a register row, checked against its columns', () => {
	it('keeps a row of ours with no document', () => {
		expect(validateRenewalEntry(ourInsurance)).toEqual({ ...ourInsurance, documentId: null });
	});

	it("keeps a supplier's row with the supplier named", () => {
		const theirs = { ...ourInsurance, holder: 'supplier', supplierName: 'Acme Scaffolding' };
		expect(validateRenewalEntry(theirs)).toMatchObject({ holder: 'supplier', supplierName: 'Acme Scaffolding' });
	});

	it('refuses a kind the register does not keep', () => {
		expect(validateRenewalEntry({ ...ourInsurance, kind: 'passport' })).toContain('kind must be one of');
	});

	it('refuses a title longer than its column, rather than cutting it', () => {
		const tooLong = 'x'.repeat(renewalEntryLimits.longestTitle + 1);
		expect(validateRenewalEntry({ ...ourInsurance, title: tooLong })).toContain('title is between 1 and');
	});

	it("refuses a supplier's row with no supplier, and our row with one", () => {
		expect(validateRenewalEntry({ ...ourInsurance, holder: 'supplier' })).toContain('names the supplier');
		expect(validateRenewalEntry({ ...ourInsurance, supplierName: 'Acme' })).toContain('left empty');
	});

	it('refuses a day that is not a real date', () => {
		expect(validateRenewalEntry({ ...ourInsurance, expiresOn: '2027-02-30' })).toContain('expiresOn');
	});

	it('refuses a row with no owner, and a document that is not an id', () => {
		expect(validateRenewalEntry({ ...ourInsurance, owner: '' })).toContain('owner');
		expect(validateRenewalEntry({ ...ourInsurance, documentId: 'policy.pdf' })).toContain('documentId');
	});
});
