import { error } from '@sveltejs/kit';
import { correctionAdded, decisionKept } from '$lib/components/deadlines/breachLogWords';
import { addBreachCorrection, decideBreachReport, unknownBreach } from '$lib/server/dataBreaches/breachLogCommands';
import { breachLogPress } from '$lib/server/dataBreaches/breachLogPress';
import { findBreachRecord } from '$lib/server/dataBreaches/keptDataBreaches';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ parent, params }) => {
	const { deadlinesOrganisation } = await parent();
	const record = await findBreachRecord(supabaseServiceClient(), deadlinesOrganisation.id, params.breachId);
	if (record === null) error(notFound, unknownBreach);
	return { record };
};

export const actions = {
	correct: async (event) => {
		const { breachId } = event.params;
		return breachLogPress((supabase, keeper, input) => addBreachCorrection(supabase, keeper, breachId, input), correctionAdded)(event);
	},
	decide: async (event) => {
		const { breachId } = event.params;
		return breachLogPress((supabase, keeper, input, now) => decideBreachReport(supabase, keeper, breachId, input, now), decisionKept)(event);
	}
} satisfies Actions;
