import { readTradeReadyAccount } from '$lib/server/tradeReady/readTradeReadyAccount';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	const { user } = await locals.safeGetSession();
	if (user === null) return { tradeReadyAccount: null };
	const { id, email } = user;
	return { tradeReadyAccount: await readTradeReadyAccount(locals.supabase, id, email ?? '') };
};
