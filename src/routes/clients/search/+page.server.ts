import { companiesHouseAsked, companiesHouseParameter, validateSearchWords } from '$lib/data/salesSearch/salesSearch';
import { findSalesRecords } from '$lib/server/salesSearch/findSalesRecords';
import { lookOnCompaniesHouse } from '$lib/server/salesSearch/lookOnCompaniesHouse';
import { officerFormActions } from '$lib/server/people/officerFormActions';
import { prospectFormActions } from '$lib/server/clients/prospectFormActions';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { Actions, PageServerLoad } from './$types';

const nothingSearched = { found: [], look: null };

/** The one search of Pipeline, Leads and Clients: what we hold for the words, and what Companies House holds when it is asked. Staff only. */
export const load: PageServerLoad = async ({ locals, url }) => {
	await requireStaff(locals);
	const words = (url.searchParams.get('q') ?? '').trim();
	const hasNoWords = words === '';
	if (hasNoWords) return { words, notice: null, ...nothingSearched };
	const refusal = validateSearchWords(words);
	if (refusal !== null) return { words, notice: refusal, ...nothingSearched };
	const isCompaniesHouseAsked = url.searchParams.get(companiesHouseParameter) === companiesHouseAsked;
	const [found, look] = await Promise.all([findSalesRecords(locals.supabase, words), isCompaniesHouseAsked ? lookOnCompaniesHouse(words) : null]);
	const isLookUnread = typeof look === 'string';
	return { words, notice: isLookUnread ? look : null, found, look: isLookUnread ? null : look };
};

export const actions: Actions = { ...prospectFormActions, ...officerFormActions };
