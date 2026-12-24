import { error, fail } from '@sveltejs/kit';
import { standingOf, standingWords } from '$lib/data/phoneLines/callOuts/callOut';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readCallOutByToken } from '$lib/server/phoneLines/callOuts/callOutRecord';
import { moveCallOutOn } from '$lib/server/phoneLines/callOuts/moveCallOutOn';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Actions, PageServerLoad } from './$types';

const noSuchLink = 'This link does not open a call-out: it may have been copied only in part.';
const notFound = 404;
const badRequest = 400;

async function openedBy(service: SupabaseClient, token: string) {
	const opened = await readCallOutByToken(service, token);
	if (opened === null) error(notFound, noSuchLink);
	return opened;
}

export const load: PageServerLoad = async ({ params }) => {
	const { callOut, engineer } = await openedBy(supabaseServiceClient(), params.token);
	const { companyName, message, callerNumber, takenAt, acceptedBy } = callOut;
	return {
		companyName,
		message,
		callerNumber,
		takenAt,
		standing: standingOf(callOut),
		standingSentence: standingWords(callOut),
		engineerName: engineer.name,
		isTheirs: acceptedBy === engineer.name
	};
};

export const actions: Actions = {
	move: async ({ params, request }) => {
		const service = supabaseServiceClient();
		const { callOut, engineer } = await openedBy(service, params.token);
		const formData = await request.formData();
		const given = Object.fromEntries([...formData.entries()].map(([field, value]) => [field, String(value)]));
		const moved = await moveCallOutOn(service, callOut, engineer, given);
		return typeof moved === 'string' ? fail(badRequest, { message: moved }) : moved;
	}
};
