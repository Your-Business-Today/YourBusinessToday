import { postedViaChannels } from '$lib/data/conversationTurn';
import { batonSentence } from './batonSentence';
import { chooseHandOff, handOffFields } from './handOffFields';
import { longestMessageBody, postMessage } from '$lib/server/conversations/postMessage';
import { objectSchema, proseField, readOptionalText, textField } from '../actionTypes';
import { settleOpenQuestions } from '$lib/server/conversations/settleOpenQuestions';
import { unmarkedAskWarningFor } from '$lib/server/conversations/unmarkedAskWarningFor';
import { applyProgress, progressField, progressRefusal, readProgress } from './progressField';
import { promiseField, promiseOnGoalRefusal, promiseRefusal, raisePromise, readPromise } from './promiseField';
import { resolveSubject, noSuchSubject } from './resolveSubject';
import { postMessageGuidance } from './postMessageGuidance';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { HandOff } from '$lib/data/conversationTurn';
import type { PostedMessage } from '$lib/server/conversations/unmarkedAskWarningFor';
import type { ResolvedSubject } from './resolveSubject';

const addressedNote =
	'It asks a question and opens by naming one person, so it waits on them as an ask. ';

function postedMessageOf(caller: McpCaller, resolved: ResolvedSubject, body: string, handOff: HandOff | null): PostedMessage {
	return { projectId: resolved.projectId, body, writerId: caller.accountId, waitingOnId: handOff?.accountId ?? null };
}

function spaced(sentence: string): string {
	return sentence === '' ? '' : ` ${sentence}`;
}

export const postMessageAction: McpAction = {
	name: 'post_message',
	area: 'conversations',
	audience: 'everyone',
	isWrite: true,
	summary: 'say something on the conversation of a goal or a task',
	guidance: postMessageGuidance,
	inputSchema: objectSchema(
		{
			goalId: textField('The goal to post on — give this or taskId'),
			taskId: textField('The task to post on — give this or goalId'),
			body: proseField('What you want to say'),
			promise: promiseField,
			progress: progressField,
			...handOffFields
		},
		['body']
	),
	run: async (caller, input) => {
		const body = readOptionalText(input, 'body');
		if (body === null) return 'Write the message first.';
		if (body.length > longestMessageBody) return `Keep it under ${longestMessageBody} characters.`;
		const resolved = await resolveSubject(caller, input);
		if (resolved === null) return noSuchSubject;
		const promise = readPromise(input);
		if (promise !== null && !('taskId' in resolved.subject)) return promiseOnGoalRefusal;
		const unfitPromise = promiseRefusal(promise);
		if (unfitPromise !== null) return unfitPromise;
		const progress = readProgress(input);
		const isProgressOffTask = progress !== null && !('taskId' in resolved.subject);
		if (progress === undefined || isProgressOffTask) return progressRefusal;
		const choice = await chooseHandOff(caller, input, resolved, body);
		if ('refusal' in choice) return choice.refusal;
		const origin = {
			postedVia: postedViaChannels.claude,
			awaiting: choice.handOff,
			askKind: choice.askKind
		};
		await postMessage(caller.supabase, resolved.subject, caller.accountId, body, origin);
		if (choice.isSettlingThread) await settleOpenQuestions(caller.supabase, resolved.subject);
		const baton = await batonSentence(caller, resolved.subject);
		const promised = promise === null ? '' : await raisePromise(caller, resolved, promise);
		const moved = progress === null ? '' : await applyProgress(caller, resolved, progress);
		const addressed = choice.isAddressed === true ? addressedNote : '';
		const unmarked = await unmarkedAskWarningFor(caller.supabase, postedMessageOf(caller, resolved, body, choice.handOff));
		return `Posted on "${resolved.title}". ${addressed}${baton}${promised}${moved}${spaced(unmarked)}`;
	}
};
