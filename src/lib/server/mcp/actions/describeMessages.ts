import { askKindLabels, type AskKind } from '$lib/data/askKind';
import { accountNameLookup } from '$lib/data/accountNames';
import { formatBritishDate } from '$lib/data/britishDate';
import { handOffLabel, type NameOf } from '$lib/data/turnLabels';
import { openHandOffs, type OpenHandOff } from '$lib/data/openHandOffs';
import { postedViaChannels } from '$lib/data/conversationTurn';
import { withAuthorNames, type NamedMessage } from '$lib/server/conversations/withAuthorNames';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { ConversationMessage } from '$lib/server/conversations/messageRecord';
import { awaitingKinds } from '$lib/data/conversationTurn';

const nobodyViewing = '';

export function threadLines(messages: ConversationMessage[], accounts: Account[]): string[] {
	if (messages.length === 0) return ['Conversation: nothing said yet.'];
	const lines = withAuthorNames(messages, accounts).map((message) => messageLine(message, nobodyViewing));
	return ['Conversation:', ...lines, batonLine(messages, accounts)];
}

export function messageLine(message: NamedMessage, viewerId: string): string {
	const audience = message.isInternal ? ' [internal]' : '';
	const via = message.postedVia === postedViaChannels.claude ? ' (by their Claude)' : '';
	const said = `${message.authorName}${via}${audience}, ${formatBritishDate(message.createdAt)}`;
	return `- ${said}: ${message.body}${batonNote(message, viewerId)}`;
}

function batonNote(message: NamedMessage, viewerId: string): string {
	const awaiting = message.awaiting;
	if (awaiting === null || awaiting.accountId !== viewerId) return '';
	const kind = askKindNote(message.askKind);
	if (awaiting.kind === awaitingKinds.claude) return ` [${kind}waiting on you, the Claude, to answer]`;
	return ` [${kind}waiting on the person you are with]`;
}

function askKindNote(askKind: AskKind | null): string {
	if (askKind === null) return '';
	return `${askKindLabels[askKind].toLowerCase()} ask, `;
}

function batonLine(messages: ConversationMessage[], accounts: Account[]): string {
	const holders = openHandOffs(messages);
	if (holders.length === 0) return 'Baton: nobody is waiting on anything.';
	const nameOf = accountNameLookup(accounts);
	const waits = holders.map((holder) => waitPhrase(holder, nameOf));
	return `Baton: waiting on ${waits.join('; and on ')}.`;
}

function waitPhrase(holder: OpenHandOff, nameOf: NameOf): string {
	const name = handOffLabel(holder.handOff, nameOf, nobodyViewing);
	const pickedUp = holder.isPickedUp ? 'picked up' : 'not picked up yet';
	return `${name} since ${formatBritishDate(holder.since)}, ${pickedUp}`;
}
