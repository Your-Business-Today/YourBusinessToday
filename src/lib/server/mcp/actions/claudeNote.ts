import { postMessage } from '$lib/server/conversations/postMessage';
import { postedViaChannels } from '$lib/data/conversationTurn';
import type { McpCaller } from '../resolveMcpCaller';

const fromClaude = { postedVia: postedViaChannels.claude, awaiting: null };

/** A note is posted inside a sentence of its own, so it is held well under the longest message a task takes. */
export const longestNote = 1000;

/** Why a note for a task's conversation cannot be posted — null when it can. */
export function validateNote(note: string): string | null {
	if (note === '') return 'Say in a line what the file shows.';
	if (note.length > longestNote) return `Keep the line under ${longestNote} characters.`;
	return null;
}

/** A line Claude puts on a task's conversation as it files or moves a file there, waiting on nobody. */
export async function postClaudeNote(caller: McpCaller, taskId: string, body: string): Promise<void> {
	await postMessage(caller.supabase, { taskId }, caller.accountId, body, fromClaude);
}
