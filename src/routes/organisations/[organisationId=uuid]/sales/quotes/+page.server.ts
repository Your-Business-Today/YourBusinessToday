import { listRegisterQuotes } from '$lib/server/leadQuotes/listRegisterQuotes';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { salesOrganisation } = await parent();
	const quotes = await listRegisterQuotes(supabaseServiceClient(), salesOrganisation.id);
	return { quotes };
};
