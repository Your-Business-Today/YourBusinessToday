import { readConversationsIn } from '$lib/server/legacyArchives/jbb/messages/conversationsReader';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, parent }) => {
	const { archive } = await parent();
	const conversations = archive === null ? null : await readConversationsIn(locals.supabase, archive);
	return { conversations };
};
