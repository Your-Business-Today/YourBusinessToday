import { describe, expect, it } from 'vitest';
import type { CallReport } from './callReport';
import { clientConfirmationText, confirmationNumberOf, isCallOutToConfirm } from './clientConfirmation';

function reportWith(details: Record<string, string>, caller = '+447700900999', transcript = 'User: There is a leak.'): CallReport {
	return { caller, transcript, details } as unknown as CallReport;
}

describe('which calls a caller is sent a confirmation for', () => {
	it.each([
		['an urgent call on any line', { urgent: 'yes', call_type: 'existing job or site' }, false, true],
		['a message taken on a call-out line', { urgent: 'no', call_type: 'existing job or site' }, true, true],
		['a message on an ordinary line that is not urgent', { urgent: 'no', call_type: 'new enquiry' }, false, false],
		['a sales call on a call-out line', { urgent: 'no', call_type: 'sales call' }, true, false],
		['a hang-up before a message on a call-out line', { call_type: 'no message left' }, true, false],
		['a recorded message marked urgent', { urgent: 'yes', call_type: 'wrong number or recorded message' }, false, false]
	])('%s', (_, details, isCallOutLine, isConfirmed) => {
		expect(isCallOutToConfirm(reportWith(details), isCallOutLine)).toBe(isConfirmed);
	});

	it('sends nothing for a call where nobody spoke', () => {
		expect(isCallOutToConfirm(reportWith({ urgent: 'yes' }, '+447700900999', ''), true)).toBe(false);
	});
});

describe('the number a confirmation goes to', () => {
	it.each([
		['the callback number the caller gave', { callback_number: '07700 900123' }, '+447700900999', '+447700900123'],
		['the number they rang from when they gave none', {}, '+447700900999', '+447700900999'],
		['the number they rang from when the callback is a landline', { callback_number: '020 7946 0000' }, '+447700900999', '+447700900999'],
		['nobody when they rang from a landline and gave none', {}, '+442079460000', null],
		['nobody when the number was withheld', {}, 'withheld', null]
	])('is %s', (_, details, caller, number) => {
		expect(confirmationNumberOf(reportWith(details, caller))).toBe(number);
	});
});

describe('the confirmation itself', () => {
	it('names the company and promises no time', () => {
		const text = clientConfirmationText('Jewel Property Serve');
		expect(text.startsWith('Jewel Property Serve:')).toBe(true);
		expect(text).not.toMatch(/minutes|hours|today|tomorrow/);
	});
});
