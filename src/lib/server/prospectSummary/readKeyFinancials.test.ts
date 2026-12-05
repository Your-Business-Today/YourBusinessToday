import { describe, expect, it } from 'vitest';
import { describeFinancials } from '$lib/data/prospectSummary/keyFinancials';
import { keyFinancialsOf } from './readKeyFinancials';
import type { AccountsReading } from '$lib/data/accountsReadingRules';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

const picked = { cash: 786000, averageEmployees: 26, accountsMadeUpTo: '2025-08-31' };
const reading = { cash: 790000, netAssets: 960000, currentAssets: 1500000, creditors: -410000, averageEmployees: null, madeUpTo: '2025-08-31' } as AccountsReading;
const company = { incorporatedOn: '2002-08-16', sector: 'Construction' } as RegisterCompany;

describe('a firm’s key financials', () => {
	it('reads the accounts as last read, with its age and sector from the register', () => {
		const financials = keyFinancialsOf(picked, reading, company);
		expect(financials).toMatchObject({ cash: 790000, netAssets: 960000, averageEmployees: 26, incorporatedOn: '2002-08-16', sector: 'Construction' });
	});

	it('falls back on the figures it was picked on when no reading is kept', () => {
		expect(keyFinancialsOf(picked, null, undefined)).toMatchObject({ cash: 786000, netAssets: null, averageEmployees: 26, sector: '' });
	});

	it('says each figure the same way, and creditors as what is owed', () => {
		const said = describeFinancials(keyFinancialsOf(picked, reading, company));
		expect(said).toContain('Cash at bank £790k · Net assets £960k · Current assets £1.5m · Creditors £410k · Staff 26');
		expect(describeFinancials(keyFinancialsOf(picked, null, undefined))).toContain('Net assets Not stated');
	});
});
