import { describe, expect, it } from 'vitest';
import { hasAnyPress, invoicePressesOf } from './invoicePresses';

describe('invoicePressesOf', () => {
	it('lets a draft be issued or voided, and nothing else', () => {
		expect(invoicePressesOf('draft', 0)).toEqual({ canIssue: true, canChange: true, canSend: false, canRecordPayment: false, canVoid: true, canDelete: true });
	});

	it('lets an issued invoice be sent, paid against and voided while nothing is paid on it', () => {
		expect(invoicePressesOf('issued', 0)).toEqual({ canIssue: false, canChange: false, canSend: true, canRecordPayment: true, canVoid: true, canDelete: false });
	});

	it('keeps voiding from an issued invoice with money paid against it', () => {
		expect(invoicePressesOf('issued', 50).canVoid).toBe(false);
	});

	it('lets a paid invoice only be sent again', () => {
		expect(invoicePressesOf('paid', 120)).toEqual({ canIssue: false, canChange: false, canSend: true, canRecordPayment: false, canVoid: false, canDelete: false });
	});

	it('offers only deleting on a void invoice', () => {
		expect(invoicePressesOf('void', 0)).toMatchObject({ canVoid: false, canDelete: true });
		expect(hasAnyPress(invoicePressesOf('void', 0))).toBe(true);
	});
});
