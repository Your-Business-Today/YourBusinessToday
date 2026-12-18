import { describe, expect, it } from 'vitest';
import { mailAddressOf, mailHandleRefusals, validateMailHandle } from './mailHandleRules';

describe('a handle a company chooses', () => {
	it.each(['harbour-lane', 'abc', 'jewel2', 'a'.repeat(30)])('takes %s as given', (handle) => {
		expect(validateMailHandle(handle)).toBe(handle);
	});

	it.each([
		['too short', 'ab'],
		['too long', 'a'.repeat(31)],
		['capitals', 'Harbour'],
		['a space', 'harbour lane'],
		['a dot', 'harbour.lane'],
		['a leading hyphen', '-harbour'],
		['a trailing hyphen', 'harbour-'],
		['an address', 'harbour@mail'],
		['not text', 42]
	])('refuses %s', (_case, handle) => {
		expect(validateMailHandle(handle)).toEqual({ refusal: mailHandleRefusals.shape });
	});

	it.each(['admin', 'postmaster', 'reply', 'no-reply'])('refuses the reserved word %s', (handle) => {
		expect(validateMailHandle(handle)).toEqual({ refusal: mailHandleRefusals.reserved });
	});

	it('makes the address on the mail subdomain', () => {
		expect(mailAddressOf('harbour-lane')).toBe('harbour-lane@mail.yourbusiness.today');
	});
});
