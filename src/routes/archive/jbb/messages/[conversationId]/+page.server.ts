import { loadConversation } from '$lib/server/legacyArchives/jbb/messages/conversationsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent, params }) => {
	const { archive } = await parent();
	return loadConversation(locals.supabase, archive, params.conversationId);
};
