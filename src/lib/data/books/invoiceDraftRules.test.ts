import { describe, expect, it } from 'vitest';
import { dueDateRefusal, validateInvoiceDraftChange, validateNewInvoiceDraft } from './invoiceDraftRules';
import { notVatRegistered } from '$lib/data/vat/vatSetup';

const customerId = '00000000-0000-4000-8000-00000000c0a1';
const salesId = '00000000-0000-4000-8000-000000004000';
const noVatCharged = { vatRate: 'none', vatPercent: 0 };
const websiteBuild = { description: 'Website build', quantity: 2, unitPrice: 500, incomeAccountId: salesId };

describe('validateNewInvoiceDraft', () => {
	it('keeps the draft as given, leaving the dates for the books to fill and the rest at their column defaults', () => {
		expect(validateNewInvoiceDraft({ customerId, lines: [websiteBuild] }, notVatRegistered)).toEqual({
			customerId,
			issueDate: null,
			dueDate: null,
			reference: '',
			notes: '',
			lines: [{ ...websiteBuild, costCentreId: null, ...noVatCharged }]
		});
	});

	it('refuses a draft with no customer or no lines', () => {
		expect(validateNewInvoiceDraft({ lines: [websiteBuild] }, notVatRegistered)).toBe('customerId is needed: it is who the invoice is made out to.');
		expect(validateNewInvoiceDraft({ customerId, lines: [] }, notVatRegistered)).toBe('lines is a list of at least one invoice line.');
	});

	it('refuses a line it would have to repair, naming the line and the field', () => {
		const lines = (line: Record<string, unknown>) => ({ customerId, lines: [websiteBuild, { ...websiteBuild, ...line }] });
		expect(validateNewInvoiceDraft(lines({ quantity: 0 }), notVatRegistered)).toBe('Line 2 quantity is above zero; 0 was given.');
		expect(validateNewInvoiceDraft(lines({ unitPrice: 10.005 }), notVatRegistered)).toBe('Line 2 unitPrice has at most 2 decimal places; 10.005 was given.');
		expect(validateNewInvoiceDraft(lines({ description: ' ' }), notVatRegistered)).toBe('Line 2 description says what the line is for, in the words the person gave.');
		expect(validateNewInvoiceDraft(lines({ incomeAccountId: 'Sales' }), notVatRegistered)).toContain('The Line 2 income account must be an id');
		expect(validateNewInvoiceDraft(lines({ costCentreId: 'Projects' }), notVatRegistered)).toContain('The Line 2 cost centre must be an id');
	});

	it('keeps a line that takes money off, and refuses lines that come to less than nothing', () => {
		const discount = { ...websiteBuild, description: 'Agreed discount', quantity: 1, unitPrice: -1000 };
		expect(validateNewInvoiceDraft({ customerId, lines: [websiteBuild, discount] }, notVatRegistered)).toEqual(
			expect.objectContaining({ lines: [{ ...websiteBuild, costCentreId: null, ...noVatCharged }, { ...discount, costCentreId: null, ...noVatCharged }] })
		);
		const tooMuchOff = { ...discount, unitPrice: -1000.01 };
		const refusal = 'The lines come to -£0.01; an invoice comes to nothing or more, so what its lines take off is no more than the rest add up to.';
		expect(validateNewInvoiceDraft({ customerId, lines: [websiteBuild, tooMuchOff] }, notVatRegistered)).toBe(refusal);
		expect(validateInvoiceDraftChange({ lines: [websiteBuild, tooMuchOff] }, notVatRegistered)).toBe(refusal);
	});

	it('refuses a date that is not a day and a reference that is not text', () => {
		expect(validateNewInvoiceDraft({ customerId, issueDate: '2026-02-30', lines: [websiteBuild] }, notVatRegistered)).toBe('issueDate is not a day on the calendar; 2026-02-30 was given.');
		expect(validateNewInvoiceDraft({ customerId, reference: 12, lines: [websiteBuild] }, notVatRegistered)).toBe('reference is text; 12 was given.');
	});
});

describe('validateInvoiceDraftChange', () => {
	it('keeps only what was given', () => {
		expect(validateInvoiceDraftChange({ invoiceId: 'x', reference: 'PO 12' }, notVatRegistered)).toEqual({ reference: 'PO 12' });
		expect(validateInvoiceDraftChange({ lines: [websiteBuild] }, notVatRegistered)).toEqual({ lines: [{ ...websiteBuild, costCentreId: null, ...noVatCharged }] });
	});

	it('refuses a change with nothing in it', () => {
		expect(validateInvoiceDraftChange({ invoiceId: 'x' }, notVatRegistered)).toContain('No change was given.');
	});
});

describe('dueDateRefusal', () => {
	it('lets an invoice fall due on or after its issue, never before', () => {
		expect(dueDateRefusal('2026-11-10', '2026-11-10')).toBeNull();
		expect(dueDateRefusal('2026-11-10', '2026-11-09')).toBe(
			'dueDate 2026-11-09 is before issueDate 2026-11-10; an invoice falls due on or after the day it is issued.'
		);
	});
});

describe('the VAT each line of a draft is charged', () => {
	const registered = { isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' as const };

	it("charges a registered organisation's default rate on a line given none, and the rate a line names", () => {
		const draft = validateNewInvoiceDraft({ customerId, lines: [websiteBuild, { ...websiteBuild, vatRate: 'zero' }] }, registered);
		expect(draft).toEqual(expect.objectContaining({ lines: [expect.objectContaining({ vatRate: 'standard', vatPercent: 20 }), expect.objectContaining({ vatRate: 'zero', vatPercent: 0 })] }));
	});

	it('charges no VAT for an organisation not registered, and refuses a rate it names', () => {
		expect(validateNewInvoiceDraft({ customerId, lines: [{ ...websiteBuild, vatRate: 'standard' }] }, notVatRegistered)).toContain('the organisation is not VAT registered');
	});

	it('refuses a rate it does not know', () => {
		expect(validateNewInvoiceDraft({ customerId, lines: [{ ...websiteBuild, vatRate: '20%' }] }, registered)).toContain('Line 1 vatRate is one of standard, reduced, zero, exempt, none');
	});

	it('refuses lines whose discount takes off more than the rest come to with their VAT', () => {
		const discount = { ...websiteBuild, quantity: 1, unitPrice: -1150, vatRate: 'none' };
		expect(validateNewInvoiceDraft({ customerId, lines: [websiteBuild, discount] }, registered)).toEqual(expect.objectContaining({ customerId }));
		expect(validateNewInvoiceDraft({ customerId, lines: [websiteBuild, { ...discount, unitPrice: -1200.01 }] }, registered)).toContain('The lines come to -£0.01');
	});
});
