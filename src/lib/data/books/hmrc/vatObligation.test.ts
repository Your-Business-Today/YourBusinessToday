import { describe, expect, it } from 'vitest';
import { vatObligationFromHmrc } from './vatObligation';
import { vatRegistrationNumberOf } from './vatRegistrationNumber';

describe('a VAT obligation as HMRC gives it', () => {
	const given = { periodKey: '18A1', start: '2026-07-01', end: '2026-09-30', due: '2026-11-07', status: 'F', received: '2026-10-20' };

	it('is kept with its status in words', () => {
		const obligation = { periodKey: '18A1', periodStart: '2026-07-01', periodEnd: '2026-09-30', dueOn: '2026-11-07', status: 'fulfilled', receivedOn: '2026-10-20' };
		expect(vatObligationFromHmrc(given)).toEqual(obligation);
	});

	it.each([
		['a status HMRC never gives', { ...given, status: 'X' }, 'neither O nor F'],
		['a period key longer than four characters', { ...given, periodKey: '18A1X' }, 'period key'],
		['no due date', { ...given, due: undefined }, 'without a start, end and due date']
	])('is refused when HMRC gives %s', (_case, odd, named) => {
		expect(vatObligationFromHmrc(odd)).toContain(named);
	});
});

describe("the number HMRC knows a company's VAT by", () => {
	it.each([
		['GB 123 4567 89', '123456789'],
		['123456789', '123456789'],
		['GB12345678', null],
		['', null]
	])('is read from %s', (vatNumber, number) => {
		expect(vatRegistrationNumberOf(vatNumber)).toBe(number);
	});
});
