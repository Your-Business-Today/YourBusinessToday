import { describe, expect, it } from 'vitest';
import { archivedValuationInvoiceOf, invoiceTotalsOf } from './archivedValuationInvoice';
import { archivedPaymentCertificateOf, certificateGroupsOf, registerSubtitleOf } from './paymentCertificates';
import { monthOf } from './valuationFigures';
import { archivedProjectOf } from '../projects/archivedProject';

const invoice = (number: string, status: string, amount: string, paid = '0') =>
	archivedValuationInvoiceOf({ ValuationInvoiceId: `inv-${number}`, Number: number, Status: status, Amount: amount, AmountPaid: paid });

describe('the valuation invoices', () => {
	it('references each as the portal did and never counts a cancelled one', () => {
		const invoices = [invoice('1', '2', '1000', '1000'), invoice('2', '1', '500'), invoice('3', '3', '200'), invoice('4', '6', '900', '900')];
		expect(invoices.map((each) => [each.reference, each.statusName])).toEqual([
			['VI-0001', 'Paid'],
			['VI-0002', 'Issued'],
			['VI-0003', 'Awaiting approval'],
			['VI-0004', 'Cancelled']
		]);
		expect(invoiceTotalsOf(invoices)).toEqual({ awaitingApproval: 200, paid: 1000, invoiced: 1500 });
	});

	it('writes the period as a month and year', () => {
		expect(monthOf('2026-11-01T00:00:00.0000000+00:00')).toBe('Nov 2026');
		expect(monthOf('')).toBe('—');
	});
});

describe('the payment certificates', () => {
	const projects = [archivedProjectOf({ ProjectId: 'p-1', Reference: 'REF-1', Name: 'First' })];
	const claimNames = new Map([['claim-1', 'Claim 1']]);
	const certificate = (id: string, project: string, amount: string, issued: string) =>
		archivedPaymentCertificateOf(
			{ PaymentCertificateId: id, ProjectId: project, CertificateNumber: id, CertifiedAmount: amount, IssuedDate: issued, ValuationClaimId: 'claim-1' },
			claimNames
		);

	it('groups them by project, newest issued first, an overpayment recovered taken off the total', () => {
		const certificates = [
			certificate('1', 'p-1', '1000.00', '2026-09-01'),
			certificate('2', 'p-1', '-200.00', '2026-10-01'),
			certificate('3', 'p-gone', '', '2026-08-01')
		];
		const groups = certificateGroupsOf(certificates, projects);
		expect(groups.map((group) => [group.title, group.summary])).toEqual([
			['REF-1 — First', '2 certificates · £800 certified'],
			['p-gone', '1 certificate · £0 certified']
		]);
		expect(groups[0].certificates.map((each) => [each.number, each.isOverpaymentRecovered, each.claimName])).toEqual([
			['2', true, 'Claim 1'],
			['1', false, 'Claim 1']
		]);
		expect(groups[1].certificates[0].certifiedAmount).toBeNull();
		expect(registerSubtitleOf(certificates)).toBe('3 certificates across all projects on record.');
	});
});
