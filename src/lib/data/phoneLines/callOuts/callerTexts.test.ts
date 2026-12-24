import { describe, expect, it } from 'vitest';
import { clientConfirmationText } from '../clientConfirmation';
import { isWithinMonthlySpending, monthStartedAt, textPartsIn } from './callerTextSpending';
import { acceptedText, reviewText } from './callerTextWords';
import { isDaytimeInTheUk } from './reviewTextTiming';

const company = 'Jewel Property Serve';
const reviewLink = 'https://g.page/r/CdZ1x2y3w4v5EBM/review';

describe('what a caller is texted', () => {
	it('names who accepted by first name alone', () => {
		expect(acceptedText(company, 'John Reed')).toBe('Jewel Property Serve: John has accepted your call-out and will be with you shortly.');
	});

	it('asks for a review with the link and the way to opt out', () => {
		const text = reviewText(company, 'John Reed', reviewLink);
		expect(text).toContain('John from Jewel Property Serve helped you recently');
		expect(text).toContain(reviewLink);
		expect(text.endsWith('Reply STOP to opt out')).toBe(true);
	});

	it.each([
		['the first text', clientConfirmationText(company), 1],
		['the accepted text', acceptedText(company, 'John Reed'), 1],
		['the review text', reviewText(company, 'John Reed', reviewLink), 2]
	])('%s is charged as Jeremy was told', (_, text, parts) => {
		expect(textPartsIn(text)).toBe(parts);
	});
});

describe('how many texts a message is charged as', () => {
	it.each([
		['160 plain characters', 'a'.repeat(160), 1],
		['161 plain characters', 'a'.repeat(161), 2],
		['a euro sign, counted twice', `${'a'.repeat(159)}€`, 2],
		['70 characters with a curly quote', `${'a'.repeat(69)}’`, 1],
		['71 characters with a curly quote', `${'a'.repeat(70)}’`, 2]
	])('%s', (_, body, parts) => {
		expect(textPartsIn(body)).toBe(parts);
	});
});

describe("the month's limit of £10", () => {
	it('has room for the 188th text and none after it', () => {
		expect(isWithinMonthlySpending(187, 'Hello')).toBe(true);
		expect(isWithinMonthlySpending(188, 'Hello')).toBe(false);
	});

	it.each([
		['in winter', '2026-12-24T10:00:00Z', '2026-12-01T00:00:00.000Z'],
		['in summer, when UK midnight is 23:00 UTC', '2027-07-09T10:00:00Z', '2027-06-30T23:00:00.000Z']
	])('starts again at UK midnight on the first, %s', (_, now, start) => {
		expect(monthStartedAt(new Date(now)).toISOString()).toBe(start);
	});
});

describe('when a review may be asked for', () => {
	it.each([
		['three in the morning', '2026-12-24T03:00:00Z', false],
		['ten in the morning', '2026-12-24T10:10:00Z', true],
		['eight at night in summer', '2027-07-09T19:00:00Z', false]
	])('%s', (_, now, isDaytime) => {
		expect(isDaytimeInTheUk(new Date(now))).toBe(isDaytime);
	});
});
