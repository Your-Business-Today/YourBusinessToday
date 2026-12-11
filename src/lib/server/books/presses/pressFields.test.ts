import { describe, expect, it } from 'vitest';
import { readPostedLines } from '$lib/data/books/presses/postedLines';
import { typedFieldsOf } from './pressFields';

describe('typedFieldsOf', () => {
	it('keeps what was typed exactly and leaves an empty box out', () => {
		const form = new FormData();
		form.append('name', ' Acme Ltd ');
		form.append('email', '');
		expect(typedFieldsOf(form, ['name', 'email', 'address'])).toEqual({ name: ' Acme Ltd ' });
	});
});

describe('readPostedLines', () => {
	it('reads the lines the form posted as one', () => {
		const lines = [{ description: 'Fees', quantity: '1', unitPrice: '100', incomeAccountId: 'a1', costCentreId: null }];
		expect(readPostedLines(JSON.stringify(lines))).toEqual(lines);
	});

	it('hands on what it cannot read as it came, for the action to refuse by name', () => {
		expect(readPostedLines('not a list')).toBe('not a list');
		expect(readPostedLines(null)).toBeNull();
	});
});
