import { describe, expect, it } from 'vitest';
import { foundRecordsOf, searchHref, searchWordsRefusal, validateSearchWords } from './salesSearch';

describe('the sales search', () => {
	it('refuses words too short or too long to search for, by name', () => {
		expect(validateSearchWords('a')).toBe(searchWordsRefusal);
		expect(validateSearchWords('a'.repeat(101))).toBe(searchWordsRefusal);
		expect(validateSearchWords('ab')).toBeNull();
	});

	it('opens a lead on Leads, a client on Clients, a Pipeline firm on its own page and a person on their record', () => {
		const found = foundRecordsOf([
			{ kind: 'company', recordId: 'lead-id', name: 'CRAGGY LTD', detail: 'lead' },
			{ kind: 'company', recordId: 'client-id', name: 'PAROCHIAL LTD', detail: 'client' },
			{ kind: 'pipeline_firm', recordId: '01234567', name: 'RUGGED LTD', detail: '1 High Street, Kingston' },
			{ kind: 'person', recordId: 'person-id', name: 'Ted Crilly', detail: 'Director' },
			{ kind: 'something_new', recordId: 'x', name: 'X', detail: '' }
		]);
		expect(found.map((record) => `${record.standing}: ${record.href}`)).toEqual([
			'Lead: /leads/lead-id',
			'Client: /clients/client-id',
			'On the Pipeline: /clients/picked/01234567',
			'Person: /people/person-id'
		]);
	});

	it('carries the words in the address, and the ask to look on Companies House', () => {
		expect(searchHref('craggy island')).toBe('/clients/search?q=craggy+island');
		expect(searchHref('craggy', true)).toBe('/clients/search?q=craggy&look=companies-house');
	});
});
