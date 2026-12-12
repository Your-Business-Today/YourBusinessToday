import { fail, redirect } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RegisterKeeper, SavedEntry } from './saveRenewalEntry';
import type { RequestEvent } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';

type EntrySave = (supabase: SupabaseClient, keeper: RegisterKeeper, input: Record<string, unknown>) => Promise<SavedEntry | string>;

const seeOther = 303;
const refused = 400;

/** A form press that saves a register row and returns to the register, or shows the refusal beside what was typed. */
export function registerEntryPress(save: EntrySave) {
	return async ({ locals, params, request }: RequestEvent<{ organisationId: string }>) => {
		const { organisation, user } = await requireOrganisationModule(locals, params.organisationId, 'deadlines');
		const input = Object.fromEntries(await request.formData());
		const keeper = { organisationId: organisation.id, accountId: user.id };
		const saved = await save(supabaseServiceClient(), keeper, input);
		if (typeof saved === 'string') return fail(refused, { refusal: saved, values: input });
		redirect(seeOther, `/organisations/${organisation.id}/deadlines/register`);
	};
}
