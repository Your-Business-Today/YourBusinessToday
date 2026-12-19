import { fail } from '@sveltejs/kit';
import { parseSeenSubjectKey } from '$lib/data/seenSubjectKey';
import { readWaitingOnYouScope } from '$lib/server/waitingOnYou/waitingOnYouScope';
import { requireSignedInCaller } from '$lib/server/waitingOnYou/signedInCaller';
import { requireUser } from '$lib/server/auth/requireUser';
import { seeEverythingSaid, seeSaidOn } from '$lib/server/saidToYou/seeSaidToYou';
import { trimmedText } from '$lib/data/trimmedText';
import type { Actions } from './$types';

const refusedStatus = 400;
const noSubject = 'Say which goal or task was seen.';

/** The Seen presses: the same command the connector's mark_said_to_me_seen runs. */
export const seenActions = {
	see: async ({ locals, request }) => {
		const user = await requireUser(locals);
		const caller = await requireSignedInCaller(user.id);
		const formData = await request.formData();
		const subject = parseSeenSubjectKey(trimmedText(formData.get('subject')));
		if (subject === null) return fail(refusedStatus, { message: noSubject });
		const refusal = await seeSaidOn(caller, [subject]);
		if (refusal !== null) return fail(refusedStatus, { message: refusal });
		return { message: 'Marked seen.' };
	},
	seeEverything: async ({ locals, url }) => {
		const user = await requireUser(locals);
		const caller = await requireSignedInCaller(user.id);
		const scope = await readWaitingOnYouScope(locals.supabase, caller, url);
		const seenCount = await seeEverythingSaid(caller, scope);
		return { message: `Marked seen on ${seenCount} goals and tasks.` };
	}
} satisfies Actions;
