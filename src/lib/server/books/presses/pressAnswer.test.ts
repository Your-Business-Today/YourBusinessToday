import { describe, expect, it } from 'vitest';
import { invoiceIdInAnswer, pressAnswerOf } from './pressAnswer';

const invoiceId = '0f8fad5b-d9cb-469f-a165-70867728950e';

describe('pressAnswerOf', () => {
	it('shows the first sentence of a done press, leaving the record read back to the page', () => {
		const answer = 'Issued invoice INV-0012 and posted its sale.\nInvoice INV-0012 to Acme Ltd';
		expect(pressAnswerOf(answer)).toEqual({ isRefused: false, message: 'Issued invoice INV-0012 and posted its sale.' });
	});

	it('shows a books refusal whole, as the connector gives it', () => {
		const answer = 'Nothing was posted. Line 1 quantity is above zero; 0 was given.';
		expect(pressAnswerOf(answer)).toEqual({ isRefused: true, message: answer });
	});

	it('takes a refusal of a shortened id for a refusal', () => {
		const answer = 'issue_invoice needs whole ids.\n- The invoiceId must be an id.\nNothing was done.';
		expect(pressAnswerOf(answer).isRefused).toBe(true);
	});

	it('takes an organisation without Accounts for a refusal', () => {
		const answer = 'No organisation you are on has Accounts switched on with that id. Call list_organisations for the ones you are on.';
		expect(pressAnswerOf(answer).isRefused).toBe(true);
	});
});

describe('invoiceIdInAnswer', () => {
	it('reads the drafted invoice from the address it opens at', () => {
		const answer = `Drafted in Acme's books.\nOpens as a document at https://example.com/organisations/x/books/invoices/${invoiceId}`;
		expect(invoiceIdInAnswer(answer)).toBe(invoiceId);
	});

	it('finds none in an answer that names no invoice', () => {
		expect(invoiceIdInAnswer('Nothing was saved.')).toBeNull();
	});
});
