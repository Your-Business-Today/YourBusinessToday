import { describe, expect, it } from 'vitest';
import searchFixture from '$lib/server/govUk/fixtures/govUkSearch.json';
import { parseGovUkDocument, resultsIn, type GovUkDocument } from '$lib/server/govUk/govUkDocumentRecord';
import { storiesFor } from './gatherGovUkNews';
import type { WatchedThing } from '$lib/data/news/watchListRules';

const documents = resultsIn(searchFixture)
	.map(parseGovUkDocument)
	.filter((document): document is GovUkDocument => document !== null);

const watched = (id: string, kind: WatchedThing['kind'], value: string): WatchedThing => ({ id, kind, value, label: '', addedAt: '2026-11-30T09:00:00Z' });

describe('the gov.uk stories each organisation is given', () => {
	it('files a page from a watched regulator, naming the regulator as why it matched', () => {
		const stories = storiesFor([{ organisationId: 'org-a', watchList: [watched('hse', 'regulator_or_topic', 'health-and-safety-executive')] }], documents);
		expect(stories).toEqual([
			{
				organisationId: 'org-a',
				story: {
					headline: 'HSE publishes new guidance on fire doors in flats',
					link: 'https://www.gov.uk/government/news/hse-fire-doors',
					publishedOn: '2026-12-01',
					watchedThingId: 'hse',
					matchReason: 'regulator or topic: health-and-safety-executive',
					note: 'gov.uk news from Health and Safety Executive'
				}
			}
		]);
	});

	it('matches a watched topic as gov.uk files the page under it', () => {
		const stories = storiesFor([{ organisationId: 'org-a', watchList: [watched('safety', 'regulator_or_topic', 'building-safety')] }], documents);
		expect(stories.map(({ story }) => story.link)).toEqual(['https://www.gov.uk/government/consultations/building-safety-levy']);
	});

	it('matches a watched word in the title or summary, whatever its case or plural, as a whole word only', () => {
		const watchList = [watched('door', 'word', 'Fire Door'), watched('lev', 'word', 'lev')];
		const stories = storiesFor([{ organisationId: 'org-a', watchList }], documents);
		expect(stories.map(({ story }) => story.matchReason)).toEqual(['word: Fire Door']);
	});

	it('gives each organisation its own copy of a page that matches both', () => {
		const watchList = [watched('hse', 'regulator_or_topic', 'health-and-safety-executive')];
		const stories = storiesFor([{ organisationId: 'org-a', watchList }, { organisationId: 'org-b', watchList }], documents);
		expect(stories.map(({ organisationId }) => organisationId)).toEqual(['org-a', 'org-b']);
	});

	it('gives nothing for a company or a sector code, which gov.uk pages are not matched on', () => {
		const watchList = [watched('co', 'company', '01234567'), watched('sic', 'sector_code', '43290')];
		expect(storiesFor([{ organisationId: 'org-a', watchList }], documents)).toEqual([]);
	});
});
