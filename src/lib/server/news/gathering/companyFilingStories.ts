import { filingKindLabels, filingKinds } from '$lib/data/filingKinds';
import { indicatorSentence } from '$lib/data/companyIndicators';
import { companyPageOf, storiesForWatches, type CompanyWatch } from './watchedCompanies';
import type { ClassifiedFiling } from '$lib/server/companiesHouse/filingHistoryRecord';
import type { CompanyProfile } from '$lib/server/companiesHouse/companyProfileRecord';
import type { GatheredStory } from './fileGatheredStories';

const activeStatus = 'active';
const filingsNote = 'Filed at Companies House.';
const standingNote = 'Its standing at Companies House.';

/** A filing about a person is told by its kind alone, so nothing about the person is kept. */
const kindsNamingAPerson = new Set<string>([filingKinds.officerAppointed, filingKinds.officerResigned]);

/** One story per recent filing and one for the company's standing when anything about it wants watching, for each organisation watching it. */
export function companyFilingStories(watches: CompanyWatch[], profile: CompanyProfile, recentFilings: ClassifiedFiling[]): GatheredStory[] {
	const companyPage = companyPageOf(profile.companyNumber);
	const filingStories = recentFilings.flatMap((filing) =>
		storiesForWatches(watches, {
			headline: (name) => `${name}: ${filingWords(filing)}`,
			link: `${companyPage}/filing-history/${encodeURIComponent(filing.transactionId)}/document`,
			publishedOn: filing.filedOn || null,
			note: () => filingsNote
		})
	);
	return [...filingStories, ...standingStories(watches, profile, companyPage)];
}

/** A change of status or a new flag makes a new link, so each standing is told once and a change is told again. */
function standingStories(watches: CompanyWatch[], profile: CompanyProfile, companyPage: string): GatheredStory[] {
	const standing = standingOf(profile);
	if (standing === '') return [];
	return storiesForWatches(watches, {
		headline: (name) => `${name}: ${standing}`,
		link: `${companyPage}?standing=${encodeURIComponent(standing)}`,
		publishedOn: null,
		note: () => standingNote
	});
}

function standingOf(profile: CompanyProfile): string {
	const status = profile.status === '' || profile.status === activeStatus ? '' : profile.status.replace(/-/g, ' ');
	return [status, indicatorSentence(profile.indicators)].filter((part) => part !== '').join(' · ');
}

function filingWords(filing: ClassifiedFiling): string {
	if (kindsNamingAPerson.has(filing.kind)) return filingKindLabels[filing.kind];
	return filing.sentence;
}
