import { error } from '@sveltejs/kit';
import { readBusinessBrainPageWhole } from '$lib/server/businessBrain/readBusinessBrainPageWhole';
import { readBusinessBrainPageHistory } from '$lib/server/businessBrain/readBusinessBrainPageHistory';
import { readBusinessBrainPageLinks } from '$lib/server/businessBrain/readBusinessBrainPageLinks';
import { readFilesNamedByPage } from '$lib/server/businessBrain/readKeptBusinessBrainFiles';
import { readBusinessBrainParentPage } from '$lib/server/businessBrain/readBusinessBrainParentPage';
import { pageNotKeptYet } from '$lib/data/businessBrainPageKeeping';
import { readBusinessBrainIndex } from '$lib/server/businessBrain/readBusinessBrainIndex';
import { readPageKeeping } from '$lib/server/businessBrain/pageKeeping/readPageKeeping';
import { pageKeepingActions } from './pageKeepingActions';
import { readEmailsOnPage } from '$lib/server/emailTags/emailsOnPage';
import { tagEmailPress, untagEmailPress } from '$lib/server/emailTags/emailTagPresses';
import { emailTagKinds } from '$lib/data/emailTags/emailTagRules';
import { readRevisionAsked } from './readRevisionAsked';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params, parent, url }) => {
	const { organisation } = await parent();
	const place = { organisationId: organisation.id, pageId: params.pageId };
	const page = await readBusinessBrainPageWhole(locals.supabase, place.organisationId, place.pageId);
	if (page === null) error(404, 'Page not found');
	const target = { kind: emailTagKinds.brainPage, id: page.pageId };
	const [history, links, files, parentPage, revision, keeping, index, emailsOnPage] = await Promise.all([
		readBusinessBrainPageHistory(locals.supabase, place.organisationId, place.pageId),
		readBusinessBrainPageLinks(locals.supabase, place.organisationId, place.pageId),
		readFilesNamedByPage(locals.supabase, place),
		readBusinessBrainParentPage(locals.supabase, place.organisationId, page.parentPageId),
		readRevisionAsked(locals.supabase, place, url),
		readPageKeeping(locals.supabase, place.organisationId, place.pageId),
		readBusinessBrainIndex(locals.supabase, place.organisationId, page.partKind),
		readEmailsOnPage(locals.supabase, place.organisationId, target)
	]);
	const otherPages = index.entries.filter((entry) => entry.pageId !== page.pageId);
	return { page, history, links, files, parentPage, revision, keeping: keeping ?? pageNotKeptYet, otherPages, ...emailsOnPage };
};

export const actions: Actions = { ...pageKeepingActions, tagEmail: tagEmailPress, untagEmail: untagEmailPress };
