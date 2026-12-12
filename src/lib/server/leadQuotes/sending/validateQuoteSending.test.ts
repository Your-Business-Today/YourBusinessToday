import { describe, expect, it } from 'vitest';
import { quoteExpiryRefusal, quoteSignerRefusal, validateQuoteSending } from './validateQuoteSending';

const today = '2026-12-12';
const jane = { signerName: 'Jane Doe', signerEmail: 'Jane@ElmRow.example' };

describe('what sending a quote asks', () => {
	it('sends to one person at once, until the day the quote stands until', () => {
		expect(validateQuoteSending({ ...jane, message: 'As discussed' }, '2026-12-31', today)).toEqual({
			signers: [{ name: 'Jane Doe', email: 'jane@elmrow.example' }],
			signingOrder: 'all_at_once',
			expiresOn: '2026-12-31',
			message: 'As discussed'
		});
	});

	it('keeps the link open the usual time when the quote names no end day', () => {
		const asked = validateQuoteSending(jane, null, today);
		expect(asked).toMatchObject({ expiresOn: '2027-01-11', message: null });
	});

	it('refuses a missing name, an address that is not one, and a day already gone', () => {
		expect(validateQuoteSending({ signerEmail: 'jane@elmrow.example' }, null, today)).toBe(quoteSignerRefusal);
		expect(validateQuoteSending({ ...jane, signerEmail: 'jane' }, null, today)).toBe(quoteSignerRefusal);
		expect(validateQuoteSending(jane, '2026-12-01', today)).toBe(quoteExpiryRefusal('2026-12-01'));
	});

	it('refuses a note longer than its column, rather than cutting it', () => {
		expect(validateQuoteSending({ ...jane, message: 'x'.repeat(2001) }, null, today)).toMatch(/^message is the note/);
	});
});
