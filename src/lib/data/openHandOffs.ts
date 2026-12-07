import { openQuestions, type TurnMessage } from './currentTurn';
import type { HandOff } from './conversationTurn';

/** Someone a thread is waiting on, since the first of their asks still open. */
export type OpenHandOff = { handOff: HandOff; since: string; isPickedUp: boolean };

/**
 * Everyone a thread is waiting on, one entry each, in the order they were first asked.
 * Two people asked on one thread are both waiting: a later ask never hides an earlier one.
 */
export function openHandOffs(messages: TurnMessage[]): OpenHandOff[] {
	const byHolder = new Map<string, OpenHandOff>();
	for (const question of openQuestions(messages)) addAsk(byHolder, question);
	return [...byHolder.values()];
}

function addAsk(byHolder: Map<string, OpenHandOff>, question: TurnMessage): void {
	const handOff = question.awaiting;
	if (handOff === null) return;
	const isPickedUp = question.pickedUpAt !== null;
	const known = byHolder.get(holderKey(handOff));
	if (known !== undefined) {
		known.isPickedUp = known.isPickedUp && isPickedUp;
		return;
	}
	byHolder.set(holderKey(handOff), { handOff, since: question.createdAt, isPickedUp });
}

function holderKey(handOff: HandOff): string {
	return `${handOff.accountId}:${handOff.kind}`;
}
