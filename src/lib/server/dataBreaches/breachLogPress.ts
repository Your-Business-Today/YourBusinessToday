import { fail } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { BreachLogKeeper, KeptOnBreach } from './breachLogCommands';
import type { RequestEvent } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';

type BreachLogWrite = (supabase: SupabaseClient, keeper: BreachLogKeeper, input: Record<string, unknown>, now: Date) => Promise<KeptOnBreach | string>;

const refused = 400;

/** A form press that writes to the breach log, then answers with what was kept or the refusal beside what was typed. */
export function breachLogPress(write: BreachLogWrite, keptMessage: string) {
	return async ({ locals, params, request }: RequestEvent<{ organisationId: string }>) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, 'deadlines');
		const input = Object.fromEntries(await request.formData());
		const keeper = { organisationId: organisation.id, accountId: user.id };
		const kept = await write(supabaseServiceClient(), keeper, input, new Date());
		if (typeof kept === 'string') return fail(refused, { refusal: kept, typed: input });
		return { message: keptMessage, breachId: kept.breachId };
	};
}
