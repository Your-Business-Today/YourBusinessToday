import { describe, expect, it } from 'vitest';
import { parseNamedCompanies } from './searchCompaniesByName';

describe('a Companies House search by name', () => {
	it('reads each company with its number, address and postcode, leaving out a result with no number', () => {
		const body = {
			items: [
				{ company_number: '01234567', title: 'CRAGGY LTD', date_of_creation: '2001-02-03', company_status: 'active', address_snippet: '1 High Street, Kingston, KT1 1AA', address: { postal_code: 'KT1 1AA' } },
				{ title: 'NO NUMBER LTD' }
			]
		};
		expect(parseNamedCompanies(body)).toEqual([
			{ companyNumber: '01234567', name: 'CRAGGY LTD', incorporatedOn: '2001-02-03', dissolvedOn: '', companyStatus: 'active', address: '1 High Street, Kingston, KT1 1AA', postcode: 'KT1 1AA', sicCodes: [] }
		]);
	});
});
