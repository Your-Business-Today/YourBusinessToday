import { describe, expect, it } from 'vitest';
import packageFixture from './fixtures/findATenderPackage.json';
import { nextPageOf, parseTenderRelease, releasesIn } from './tenderNoticeRecord';
import { contractsFinder, findATender } from './tenderFeeds';

describe('parseTenderRelease', () => {
	const notices = releasesIn(packageFixture).map((release) => parseTenderRelease(release, findATender.noticeLinkOf));

	it('reads the buyer, the value, the closing day and every CPV code, linked to the notice page', () => {
		expect(notices[0]).toEqual({
			title: 'Fire door replacement across council housing',
			description: 'Replacement and inspection of flat entrance fire doors.',
			link: 'https://www.find-tender.service.gov.uk/Notice/041234-2026',
			publishedOn: '2026-12-01',
			buyer: 'Royal Borough of Kingston upon Thames',
			value: { amount: 1250000, currency: 'GBP' },
			closesOn: '2027-01-15',
			cpvCodes: ['45421131', '44221220']
		});
	});

	it('finds the buyer among the parties when the release names none, and leaves out what it does not say', () => {
		expect(notices[1]).toMatchObject({ buyer: 'NHS Supply Chain', value: null, closesOn: null, description: '' });
	});

	it('leaves out a release with no notice page', () => {
		expect(notices[2]).toBeNull();
	});

	it('follows the package to its next page, and stops at the last', () => {
		expect(nextPageOf(packageFixture)).toBe('https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages?cursor=abc');
		expect(nextPageOf({ releases: [] })).toBeNull();
	});
});

describe('the tender feeds', () => {
	it('link a Contracts Finder notice by the id in its OCID', () => {
		expect(contractsFinder.noticeLinkOf({ ocid: 'ocds-b5fd17-6f1e2c3d-aaaa-bbbb' })).toBe('https://www.contractsfinder.service.gov.uk/Notice/6f1e2c3d-aaaa-bbbb');
	});

	it('ask each feed for one day of tenders', () => {
		const page = findATender.firstPageOf('2026-12-01', '2026-12-02');
		expect(page.searchParams.get('updatedFrom')).toBe('2026-12-01T00:00:00');
		expect(page.searchParams.get('stages')).toBe('tender');
		expect(contractsFinder.firstPageOf('2026-12-01', '2026-12-02').searchParams.get('publishedTo')).toBe('2026-12-02');
	});
});
