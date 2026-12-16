import { describe, expect, it } from 'vitest';
import { recordsForAddress, type OrganisationRecord } from './organisationEmailRecords';

const records: OrganisationRecord[] = [
	{ kind: 'customer', id: 'c1', name: 'Harbour Homes', email: 'accounts@harbourhomes.co.uk', website: '' },
	{ kind: 'supplier', id: 's1', name: 'Pipe Supplies', email: 'sales@pipesupplies.com', website: '' },
	{ kind: 'lead', id: 'l1', name: 'Bright Lettings', email: '', website: 'https://www.brightlettings.co.uk' },
	{ kind: 'customer', id: 'c2', name: 'Jo Smith', email: 'jo.smith@gmail.com', website: '' }
];

describe("an address among an organisation's own records", () => {
	it.each([
		['accounts@harbourhomes.co.uk', 'c1', 'address'],
		['Sales@PipeSupplies.com', 's1', 'address'],
		['dave@harbourhomes.co.uk', 'c1', 'domain'],
		['orders@pipesupplies.com', 's1', 'domain'],
		['hello@brightlettings.co.uk', 'l1', 'domain'],
		['jo.smith@gmail.com', 'c2', 'address']
	])('matches %s to %s by its %s', (address, id, matchedBy) => {
		const { matches } = recordsForAddress(address, records);
		expect(matches.map((match) => [match.id, match.matchedBy])).toEqual([[id, matchedBy]]);
	});

	it.each(['someone.else@gmail.com', 'info@unknown.co.uk'])('holds nobody for %s, never matching a free mail domain', (address) => {
		expect(recordsForAddress(address, records).matches).toEqual([]);
	});
});
