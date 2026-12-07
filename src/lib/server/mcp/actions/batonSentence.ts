import { accountNameLookup } from '$lib/data/accountNames';
import { openHandOffs } from '$lib/data/openHandOffs';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { getThread } from '$lib/server/conversations/getThread';
import { awaitingKinds, type HandOff } from '$lib/data/conversationTurn';
import type { NameOf } from '$lib/data/turnLabels';
import type { ConversationSubject } from '$lib/server/conversations/conversationSubject';
import type { McpCaller } from '../resolveMcpCaller';

const shouldIncludeInternal = false;

/** Who holds the baton on the thread once the message is posted, read as read_task reads it. */
export async function batonSentence(caller: McpCaller, subject: ConversationSubject): Promise<string> {
	const messages = await getThread(caller.supabase, subject, shouldIncludeInternal);
	const handOffs = openHandOffs(messages).map((holder) => holder.handOff);
	if (handOffs.length === 0) return 'Nobody is waiting on anything now.';
	const accountIds = handOffs.map((handOff) => handOff.accountId);
	const nameOf = accountNameLookup(await getAccountsById(caller.supabase, accountIds));
	return handOffs.map((handOff) => holderSentence(handOff, nameOf)).join(' ');
}

function holderSentence(handOff: HandOff, nameOf: NameOf): string {
	const name = nameOf(handOff.accountId);
	if (handOff.kind === awaitingKinds.claude) return `The baton is with ${name}’s Claude to answer.`;
	return `The baton is with ${name}: their Claude will bring it to them.`;
}
