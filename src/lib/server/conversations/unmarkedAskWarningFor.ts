import { getPeopleOnProject } from '$lib/server/members/getPeopleOnProject';
import { peopleAskedWithoutWaiting, unmarkedAskWarning } from '$lib/data/unmarkedAsk';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A message just posted, as the warning about the people it asks of without waiting on them reads it. */
export type PostedMessage = { projectId: string; body: string; writerId: string; waitingOnId: string | null };

/**
 * The warning for a message that asks something of people on its project by name without waiting on
 * them, or nothing; the site's form and the connector's post_message both give it to the poster.
 */
export async function unmarkedAskWarningFor(supabase: SupabaseClient, message: PostedMessage): Promise<string> {
	const people = await getPeopleOnProject(supabase, message.projectId);
	const { body, writerId, waitingOnId } = message;
	return unmarkedAskWarning(peopleAskedWithoutWaiting(body, { people, writerId, waitingOnId }));
}

/** The warning as a sentence that follows others in a reply, or nothing. */
export async function unmarkedAskNote(supabase: SupabaseClient, message: PostedMessage): Promise<string> {
	const warning = await unmarkedAskWarningFor(supabase, message);
	return warning === '' ? '' : ` ${warning}`;
}
