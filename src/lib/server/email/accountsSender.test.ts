import { describe, expect, it } from 'vitest';
import { accountsSender, accountsSenderFor } from './accountsSender';

describe('who an invoice goes out as', () => {
	it("sends Your Business Today's own invoices as itself, by either of its names", () => {
		expect(accountsSender).toBe('Your Business Today Ltd <accounts@yourbusiness.today>');
		expect(accountsSenderFor({ name: 'Your Business Today Ltd' })).toBe(accountsSender);
		expect(accountsSenderFor({ name: 'Your Business Today' })).toBe(accountsSender);
	});

	it("sends any other seller's invoices from the accounts mailbox in the seller's name", () => {
		expect(accountsSenderFor({ name: 'Jewel Passive Fire Protection Ltd' })).toBe(
			'"Jewel Passive Fire Protection Ltd via Your Business Today" <accounts@yourbusiness.today>'
		);
	});

	it('leaves out of the name what would break the address', () => {
		expect(accountsSenderFor({ name: 'Smith "and" Sons <Ltd>\r\n' })).toBe('"Smith and Sons Ltd via Your Business Today" <accounts@yourbusiness.today>');
	});
});
