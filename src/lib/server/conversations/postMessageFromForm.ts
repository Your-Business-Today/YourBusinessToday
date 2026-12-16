import { isHandedToWriter, selfHandOffRefusal } from '$lib/data/batonRule';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { fail } from '@sveltejs/kit';
import { getPeopleOnProject } from '$lib/server/members/getPeopleOnProject';
import { messageFormRefusal, readMessageForm } from './readMessageForm';
import { postMessage } from './postMessage';
import { unmarkedAskWarningFor } from './unmarkedAskWarningFor';
import type { ConversationSubject } from './conversationSubject';
import type { SupabaseClient } from '@supabase/supabase-js';

export const handOffRefusal = 'The person who answers next must be on the project.';

/** A message typed on the site, waiting on an answer from someone else on the project or on nobody. */
export async function postMessageFromForm(
	supabase: SupabaseClient,
	projectId: string,
	subject: ConversationSubject,
	authorAccountId: string,
	formData: FormData
) {
	const submission = readMessageForm(formData);
	if (submission === null) return fail(400, { message: messageFormRefusal });
	const awaiting = submission.awaiting;
	if (isHandedToWriter(awaiting, authorAccountId)) return fail(400, { message: selfHandOffRefusal });
	if (awaiting !== null) {
		const people = await getPeopleOnProject(supabase, projectId);
		const isOnProject = people.some((person) => person.id === awaiting.accountId);
		if (!isOnProject) return fail(400, { message: handOffRefusal });
	}
	const origin = { postedVia: postedViaChannels.site, awaiting, askKind: submission.askKind };
	await postMessage(supabase, subject, authorAccountId, submission.body, origin);
	const waitingOnId = awaiting?.accountId ?? null;
	const warning = await unmarkedAskWarningFor(supabase, { projectId, body: submission.body, writerId: authorAccountId, waitingOnId });
	return warning === '' ? {} : { message: warning };
}
