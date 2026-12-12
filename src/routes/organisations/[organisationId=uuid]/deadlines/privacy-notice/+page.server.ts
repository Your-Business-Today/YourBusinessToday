import { fail } from '@sveltejs/kit';
import { ukClockAt } from '$lib/data/ukClock';
import { recordKindsFromForm } from '$lib/data/privacyNotice/validatePrivacyRecordKinds';
import { recordKindsSaved, versionKeptWords } from '$lib/components/deadlines/privacyNoticeWords';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { keepPrivacyNoticeVersion, readPrivacyNotice, setPrivacyRecordKinds } from '$lib/server/privacyNotice/privacyNoticeCommands';
import { renderDocumentHtml } from '$lib/server/projectDocuments/renderDocumentHtml';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const refused = 400;
const deadlinesModule = 'deadlines';

function today(): string {
	return ukClockAt(new Date()).date;
}

export const load: PageServerLoad = async ({ locals, params }) => {
	const { organisation } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
	const reading = await readPrivacyNotice(supabaseServiceClient(), organisation, today());
	const { filled } = reading;
	return { reading, noticeHtml: renderDocumentHtml(filled.markdown) };
};

export const actions = {
	saveRecordKinds: async ({ locals, params, request }) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
		const given = recordKindsFromForm(await request.formData());
		const saved = await setPrivacyRecordKinds(supabaseServiceClient(), organisation.id, user.id, given);
		if (typeof saved === 'string') return fail(refused, { refusal: saved });
		return { message: recordKindsSaved };
	},
	keepVersion: async ({ locals, params }) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, deadlinesModule);
		const kept = await keepPrivacyNoticeVersion(supabaseServiceClient(), organisation, user.id, today());
		if (typeof kept === 'string') return fail(refused, { refusal: kept });
		return { message: versionKeptWords(kept.versionNumber) };
	}
} satisfies Actions;
