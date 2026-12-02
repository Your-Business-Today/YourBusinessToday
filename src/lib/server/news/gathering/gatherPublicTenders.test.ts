import { describe, expect, it } from 'vitest';
import packageFixture from '$lib/server/tenders/fixtures/findATenderPackage.json';
import { parseTenderRelease, releasesIn, type TenderNotice } from '$lib/server/tenders/tenderNoticeRecord';
import { findATender } from '$lib/server/tenders/tenderFeeds';
import { tenderStoriesFor } from './gatherPublicTenders';
import type { WatchedThing } from '$lib/data/news/watchListRules';

const notices = releasesIn(packageFixture)
	.map((release) => parseTenderRelease(release, findATender.noticeLinkOf))
	.filter((notice): notice is TenderNotice => notice !== null);

const watched = (id: string, kind: WatchedThing['kind'], value: string): WatchedThing => ({ id, kind, value, label: '', addedAt: '2026-11-30T09:00:00Z' });
const storiesWatching = (...watchList: WatchedThing[]) => tenderStoriesFor([{ organisationId: 'org-a', watchList }], notices);

describe('the tenders each organisation is given', () => {
	it('files a tender under a watched CPV code, its line carrying the buyer, the value and the closing day', () => {
		expect(storiesWatching(watched('doors', 'sector_code', '45421131'))).toEqual([
			{
				organisationId: 'org-a',
				story: {
					headline: 'Fire door replacement across council housing',
					link: 'https://www.find-tender.service.gov.uk/Notice/041234-2026',
					publishedOn: '2026-12-01',
					watchedThingId: 'doors',
					matchReason: 'CPV code: 45421131',
					note: 'Tender from Royal Borough of Kingston upon Thames, worth £1,250,000, closes 15 Jan 2027'
				}
			}
		]);
	});

	it('takes a watched code to cover every code below it, check digit or not', () => {
		expect(storiesWatching(watched('construction', 'sector_code', '45000000-7')).map(({ story }) => story.matchReason)).toEqual(['CPV code: 45000000-7']);
		expect(storiesWatching(watched('roads', 'sector_code', '45230000'))).toEqual([]);
	});

	it('matches an item’s own code as well as the main one', () => {
		expect(storiesWatching(watched('doors', 'sector_code', '44221220'))).toHaveLength(1);
	});

	it('matches a watched word in the title or description', () => {
		expect(storiesWatching(watched('catering', 'word', 'catering')).map(({ story }) => story.note)).toEqual(['Tender from NHS Supply Chain']);
	});

	it('never matches a tender on a five figure SIC code, which tenders do not carry', () => {
		expect(storiesWatching(watched('sic', 'sector_code', '43290'))).toEqual([]);
	});
});
