import { fail } from '@sveltejs/kit';
import { runWriteAction } from '$lib/server/mcp/runAction';
import { requireSignedInCaller } from '$lib/server/waitingOnYou/signedInCaller';
import { pressAnswerOf } from './pressAnswer';
import type { McpToolAnswer } from '$lib/server/mcp/mcpContent';

const httpBadRequest = 400;

/** One press of an Accounts page: the connector action it runs and the fields the form gave it. */
export type BooksPress = { accountId: string; organisationId: string; actionName: string; fields: Record<string, unknown> };

/**
 * Runs the very action the person's Claude runs through the connector, as the person, so the site and the connector
 * pass the same gates, make the same checks and give the same refusals. A refusal stays beside the form that was pressed.
 */
export async function pressConnectorAction(press: BooksPress) {
	const answer = await runPress(press);
	const { isRefused, message } = pressAnswerOf(answer);
	if (isRefused) return fail(httpBadRequest, { message });
	return { pressMessage: message };
}

/** The connector's whole answer, for a press that goes on to read what it made, such as the draft it opens. */
export async function runPress({ accountId, organisationId, actionName, fields }: BooksPress): Promise<McpToolAnswer> {
	const caller = await requireSignedInCaller(accountId);
	return runWriteAction(caller, actionName, { ...fields, organisationId });
}
