import { describe, expect, it } from 'vitest';
import { serviceCostLinesOf, type ServiceCostEntry } from './serviceCostLines';

const ybt = '00000000-0000-0000-0000-0000000000a1';
const propertyServe = '00000000-0000-0000-0000-0000000000a2';
const companyNames = new Map([
	[ybt, 'Harbour Digital'],
	[propertyServe, 'Harbour Lettings']
]);

const bill = (service: ServiceCostEntry['service'], payerOrganisationId: string, amount: number): ServiceCostEntry => ({
	service,
	payerOrganisationId,
	billedOn: '2026-11-03',
	amount,
	readFrom: 'Typed in',
	billReference: 'INV-1'
});

const lineFor = (key: string, lines: ReturnType<typeof serviceCostLinesOf>) => lines.find((line) => line.service === key);

describe('the services register for a month', () => {
	it('lists every service, with none billed left at nothing', () => {
		const lines = serviceCostLinesOf({ costs: [], shouldPayBy: new Map(), companyNames });
		expect(lines).toHaveLength(12);
		expect(lineFor('hiscox', lines)).toMatchObject({ total: 0, paidBy: [], shouldPay: null, isPaidByWrongCompany: false });
	});

	it('adds up a service’s bills and names each company that paid them', () => {
		const costs = [bill('anthropic', ybt, 180), bill('anthropic', propertyServe, 90.5)];
		const line = lineFor('anthropic', serviceCostLinesOf({ costs, shouldPayBy: new Map(), companyNames }));
		expect(line).toMatchObject({ total: 270.5, paidBy: ['Harbour Digital', 'Harbour Lettings'], isPaidByWrongCompany: false });
	});

	it('flags a bill paid by a company other than the one that should pay', () => {
		const shouldPayBy = new Map([['twilio' as const, ybt]]);
		const line = lineFor('twilio', serviceCostLinesOf({ costs: [bill('twilio', propertyServe, 40)], shouldPayBy, companyNames }));
		expect(line).toMatchObject({ shouldPay: 'Harbour Digital', isPaidByWrongCompany: true });
	});

	it('does not flag a service paid by the company that should pay', () => {
		const shouldPayBy = new Map([['vercel' as const, ybt]]);
		const line = lineFor('vercel', serviceCostLinesOf({ costs: [bill('vercel', ybt, 20.98)], shouldPayBy, companyNames }));
		expect(line?.isPaidByWrongCompany).toBe(false);
	});
});
