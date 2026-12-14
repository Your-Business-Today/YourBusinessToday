import { describe, expect, it } from 'vitest';
import { rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import { blankDetails, type InvoiceCis, type InvoiceLine, type InvoiceVat } from './invoiceDraft';
import { missingFrom } from './invoiceGaps';
import { invoiceTotalsFor } from './invoiceTotals';

const rules = rulesFor('2026/27');
const labourAndMaterials: InvoiceLine[] = [
	{ description: 'Second fix, plots 4 to 6', kind: 'labour', amount: '2000' },
	{ description: 'Cable and accessories at cost', kind: 'materials', amount: '500' }
];
const labourOnly: InvoiceLine[] = [{ description: 'Second fix', kind: 'labour', amount: '1000' }];

const totalsFor = (lines: InvoiceLine[], cis: InvoiceCis, vat: InvoiceVat) => invoiceTotalsFor({ lines, cis, vat }, rules);

describe('the invoice builder, the prototype’s four hand-worked invoices', () => {
	it('A: not VAT registered at 20% takes £400 off the labour and leaves £2,100 due', () => {
		expect(totalsFor(labourAndMaterials, 'registered', 'none')).toMatchObject({ net: 2500, vat: 0, total: 2500, cis: 400, due: 2100, reverseChargeVat: 0 });
	});

	it('B: reverse charge shows £500 VAT for the customer without adding it', () => {
		expect(totalsFor(labourAndMaterials, 'registered', 'reverseCharge')).toMatchObject({ net: 2500, vat: 0, total: 2500, cis: 400, due: 2100, reverseChargeVat: 500 });
	});

	it('C: normal VAT at 30% adds £200 VAT and takes £300 CIS', () => {
		expect(totalsFor(labourOnly, 'unregistered', 'standard')).toMatchObject({ net: 1000, vat: 200, total: 1200, cis: 300, due: 900 });
	});

	it('D: gross status takes no CIS', () => {
		expect(totalsFor(labourOnly, 'gross', 'none')).toMatchObject({ total: 1000, cis: 0, due: 1000 });
	});

	it('takes no CIS off a line of materials', () => {
		const materialsOnly: InvoiceLine[] = [{ description: '', kind: 'materials', amount: '1000' }];
		expect(totalsFor(materialsOnly, 'registered', 'none')).toMatchObject({ cis: 0, due: 1000 });
	});
});

describe('what an invoice still lacks', () => {
	it('names every missing detail, and nothing once it is filled in', () => {
		const draft = { ...blankDetails, lines: labourOnly, cis: 'registered' as const, vat: 'none' as const };
		expect(missingFrom(draft, 1000)).toEqual(['name', 'address', 'contractorName', 'contractorAddress', 'number', 'date', 'period']);
		const filled = { ...draft, name: 'A Sparks', address: '1 High Street', contractorName: 'Main Contractor Ltd', contractorAddress: '2 Low Road', number: '1', date: '2026-12-13', period: 'Week ending 11/12/2026' };
		expect(missingFrom(filled, 1000)).toEqual([]);
		expect(missingFrom({ ...filled, vat: 'standard' }, 1000)).toEqual(['vatNumber']);
	});
});
