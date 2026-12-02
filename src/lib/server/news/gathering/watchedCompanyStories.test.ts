import { describe, expect, it } from 'vitest';
import { companyFilingStories } from './companyFilingStories';
import { gazetteStoriesFor } from './gazetteNewsStories';
import { watchedCompaniesOf } from './watchedCompanies';
import type { ClassifiedFiling } from '$lib/server/companiesHouse/filingHistoryRecord';
import type { CompanyProfile } from '$lib/server/companiesHouse/companyProfileRecord';
import type { WatchedThing } from '$lib/data/news/watchListRules';

const watched = (id: string, value: string, label: string): WatchedThing => ({ id, kind: 'company', value, label, addedAt: '2026-11-30T09:00:00Z' });
const watchedCompanies = watchedCompaniesOf([
	{ organisationId: 'org-a', watchList: [watched('acme-a', '01234567', 'Acme Builders'), { ...watched('word', 'door', ''), kind: 'word' }] },
	{ organisationId: 'org-b', watchList: [watched('acme-b', '01234567', '')] }
]);
const acmeWatches = watchedCompanies.get('01234567') ?? [];
const steadyIndicators = { statusDetail: '', lastAccountsType: 'micro-entity', isAccountsOverdue: false, isConfirmationOverdue: false, hasInsolvency: false, hasCharges: false };
const profile: CompanyProfile = { companyNumber: '01234567', name: 'ACME BUILDERS LIMITED', status: 'active', indicators: steadyIndicators };
const filingOf = (kind: ClassifiedFiling['kind'], sentence: string): ClassifiedFiling => ({ transactionId: `tx-${kind}`, filedOn: '2026-11-28', formType: '', kind, feedKind: 'filing' as ClassifiedFiling['feedKind'], sentence, madeUpTo: '' });

describe('the companies Business News watches', () => {
	it('gathers each watched company with every organisation watching it, and nothing else', () => {
		expect([...watchedCompanies.keys()]).toEqual(['01234567']);
		expect(acmeWatches.map(({ organisationId, name }) => [organisationId, name])).toEqual([['org-a', 'Acme Builders'], ['org-b', '01234567']]);
	});

	it('tells each organisation of a Gazette notice naming the company, in the words it calls the company by', () => {
		const notice = { noticeId: '4567890', noticeUrl: 'https://www.thegazette.co.uk/notice/4567890', kind: 'winding_up_petitioned' as const, publishedOn: '2026-12-01', companyNumber: '01234567' };
		const stories = gazetteStoriesFor(watchedCompanies, [notice, { ...notice, noticeId: '1', companyNumber: '07654321' }]);
		expect(stories).toEqual([
			{
				organisationId: 'org-a',
				story: {
					headline: 'Winding-up petition: Acme Builders',
					link: 'https://www.thegazette.co.uk/notice/4567890',
					publishedOn: '2026-12-01',
					watchedThingId: 'acme-a',
					matchReason: 'company: 01234567',
					note: 'The Gazette published a winding-up petition against Acme Builders.'
				}
			},
			expect.objectContaining({ organisationId: 'org-b' })
		]);
	});

	it('tells each recent filing by its own link, and a director’s filing by its kind alone, naming nobody', () => {
		const filings = [filingOf('name_change', 'Change of name to ACME HOMES LIMITED'), filingOf('officer_appointed', 'Director appointed: JANE SMITH')];
		const stories = companyFilingStories(acmeWatches.slice(0, 1), profile, filings);
		expect(stories.map(({ story }) => [story.headline, story.link])).toEqual([
			['Acme Builders: Change of name to ACME HOMES LIMITED', 'https://find-and-update.company-information.service.gov.uk/company/01234567/filing-history/tx-name_change/document'],
			['Acme Builders: Director appointed', 'https://find-and-update.company-information.service.gov.uk/company/01234567/filing-history/tx-officer_appointed/document']
		]);
	});

	it('tells the standing only when the status or a flag wants watching, each standing under a link of its own', () => {
		expect(companyFilingStories(acmeWatches.slice(0, 1), profile, [])).toEqual([]);
		const troubled = { ...profile, status: 'liquidation', indicators: { ...steadyIndicators, isAccountsOverdue: true } };
		const [standing] = companyFilingStories(acmeWatches.slice(0, 1), troubled, []);
		expect(standing.story.headline).toBe('Acme Builders: liquidation · accounts overdue');
		expect(standing.story.link).toBe('https://find-and-update.company-information.service.gov.uk/company/01234567?standing=liquidation%20%C2%B7%20accounts%20overdue');
	});
});
