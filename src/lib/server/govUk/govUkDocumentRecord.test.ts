import { describe, expect, it } from 'vitest';
import searchFixture from './fixtures/govUkSearch.json';
import { parseGovUkDocument, resultsIn } from './govUkDocumentRecord';

describe('parseGovUkDocument', () => {
	const documents = resultsIn(searchFixture).map(parseGovUkDocument);

	it('reads a news story with its full link, its day and the organisation it is from', () => {
		expect(documents[0]).toEqual({
			title: 'HSE publishes new guidance on fire doors in flats',
			description: 'Responsible persons must check fire doors every three months.',
			link: 'https://www.gov.uk/government/news/hse-fire-doors',
			publishedOn: '2026-12-01',
			kind: 'News',
			organisations: [{ slug: 'health-and-safety-executive', title: 'Health and Safety Executive' }],
			topicSlugs: []
		});
	});

	it('reads a topic given as a bare slug, and names a consultation by its kind', () => {
		expect(documents[1]).toMatchObject({ kind: 'Policy or consultation', topicSlugs: ['building-safety'] });
	});

	it('leaves out a result with no title', () => {
		expect(documents[3]).toBeNull();
	});

	it('reads an answer with no results as none', () => {
		expect(resultsIn({})).toEqual([]);
		expect(resultsIn(null)).toEqual([]);
	});
});
