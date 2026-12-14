import { describe, expect, it } from 'vitest';
import type { VatSetup } from '$lib/data/vat/vatSetup';
import { costVatOf } from './costVatRules';
import { recordedCostLines } from '../expensePostings';

const registered: VatSetup = { isVatRegistered: true, vatNumber: 'GB123456789', defaultVatRate: 'standard' };
const labour = { expenseAccountId: 'subcontract', costCentreId: null, amount: 5000 };

describe('a supplier bill under the construction reverse charge', () => {
	it('works the VAT on the whole amount, since the supplier charged none', () => {
		expect(costVatOf({ vatRate: 'reverse_standard', vatAmount: null }, 5000, registered)).toEqual({
			vatRate: 'reverse_standard',
			vatPercent: 0,
			vatAmount: 1000
		});
		expect(costVatOf({ vatRate: 'reverse_reduced', vatAmount: null }, 5000, registered)).toEqual({
			vatRate: 'reverse_reduced',
			vatPercent: 0,
			vatAmount: 250
		});
		expect(costVatOf({ vatRate: 'reverse_standard', vatAmount: 0 }, 5000, registered)).toContain('above zero under the reverse charge');
	});

	it('debits the cost whole, owes the supplier the cost alone, and both reclaims and owes its VAT', () => {
		const reclaimed = { accountId: 'vat reclaimable', amount: 1000, owedOnAccountId: 'vat owed' };
		expect(recordedCostLines(labour, 'creditors', reclaimed)).toEqual([
			{ accountId: 'subcontract', costCentreId: null, debit: 5000, credit: 0 },
			{ accountId: 'vat reclaimable', costCentreId: null, debit: 1000, credit: 0 },
			{ accountId: 'creditors', costCentreId: null, debit: 0, credit: 5000 },
			{ accountId: 'vat owed', costCentreId: null, debit: 0, credit: 1000 }
		]);
	});
});
