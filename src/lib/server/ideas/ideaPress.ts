import { fail } from '@sveltejs/kit';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';

type IdeaWrite<Kept> = (supabase: SupabaseClient, accountId: string, input: Record<string, unknown>) => Promise<Kept | string>;

const refused = 400;

/** A form press by staff that writes to the ideas, then answers with what was kept or the refusal. */
export function ideaPress<Kept>(write: IdeaWrite<Kept>, keptMessage: (kept: Kept) => string) {
	return async ({ locals, request }: RequestEvent) => {
		const user = await requireStaff(locals);
		const input = Object.fromEntries(await request.formData());
		const kept = await write(locals.supabase, user.id, input);
		if (typeof kept === 'string') return fail(refused, { message: kept });
		return { message: keptMessage(kept) };
	};
}
