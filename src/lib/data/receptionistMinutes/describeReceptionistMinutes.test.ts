import { describe, expect, it } from 'vitest';
import { callLengthInWords, describeReceptionistMinutes, entryInWords, entryMinutesInWords } from './describeReceptionistMinutes';

const minutesLine = { scheduleTitle: 'Monthly fees', minutesEachInvoice: 500, pricePerMinute: 0.2 };
const company = { organisationName: 'Prentice', minutesLeft: 1234, minutesLine, entries: [] };

describe("a company's receptionist minutes in words", () => {
	it('says what is left and what buys them', () => {
		expect(describeReceptionistMinutes(company)).toEqual({
			headline: '1,234 minutes left',
			buying: 'Monthly fees buys 500 minutes with each invoice, at £0.20 a minute. Minutes not used carry forward and never expire.',
			atNone: 'With none left, calls ring the team, then go to voicemail. No minute is ever billed beyond those bought.'
		});
	});

	it('says the receptionist is not answering at none, and how to start buying', () => {
		const words = describeReceptionistMinutes({ ...company, minutesLeft: 0, minutesLine: null });
		expect(words.headline).toBe('No receptionist minutes left');
		expect(words.atNone).toContain('The receptionist is not answering');
		expect(words.buying).toContain('ticks "Buys receptionist minutes"');
	});

	it('shows each entry with its sign and each call with its length', () => {
		expect(entryMinutesInWords(500)).toBe('+500');
		expect(entryMinutesInWords(-3)).toBe('-3');
		expect(callLengthInWords(185)).toBe('3m 05s');
		expect(callLengthInWords(null)).toBe('');
		expect(entryInWords({ id: 'e1', kind: 'granted', minutes: 300, invoiceId: null, callSeconds: null, reason: "Jewel's own lines", recordedAt: '2026-12-19T12:00:00Z' })).toBe(
			"Given by Your Business Today: Jewel's own lines"
		);
	});
});
