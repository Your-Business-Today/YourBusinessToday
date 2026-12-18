import { companyScopeFields } from './companyScopeField';
import { objectSchema, readOptionalFlag, readOptionalText, textField, type McpAction } from '../actionTypes';
import { readCompanyScope } from '../companyScopeAccess';
import { seeEverythingSaid, seeSaidOn } from '$lib/server/saidToYou/seeSaidToYou';
import type { SeenSubject } from '$lib/data/seenSubjectKey';

const everythingFieldName = 'everything';
const badEverything = 'everything is true or false. Nothing was marked seen.';

/** The connector's door to the Seen presses on the Waiting on you page. */
export const markSaidToMeSeenAction: McpAction = {
	name: 'mark_said_to_me_seen',
	area: 'conversations',
	audience: 'everyone',
	isWrite: true,
	summary: 'mark what was said to you on a goal or task as seen, so it leaves "Said to you, not seen yet" in list_waiting_on_me',
	guidance:
		'Call it once the person has read what list_waiting_on_me lists under "Said to you, not seen yet" for a goal or ' +
		'task: name it with taskId or goalId. Answering there with post_message clears it too, so this is for what ' +
		'they read and need not answer. everything true marks the whole section seen, narrowed by organisationId; ' +
		'use it only when the person says they have seen it all. Anything said there afterwards comes back.',
	inputSchema: objectSchema({
		taskId: textField('The task whose words were seen'),
		goalId: textField('The goal whose words were seen'),
		[everythingFieldName]: { type: 'boolean', description: 'True to mark everything said to you seen at once' },
		...companyScopeFields
	}),
	run: async (caller, input) => {
		const isEverything = readOptionalFlag(input, everythingFieldName);
		if (isEverything === null) return badEverything;
		if (isEverything) return seeEverythingWithin(caller, input);
		const refusal = await seeSaidOn(caller, subjectsNamedIn(input));
		return refusal ?? 'Marked seen. What is said there from now on comes back to the list.';
	}
};

async function seeEverythingWithin(caller: Parameters<McpAction['run']>[0], input: Record<string, unknown>): Promise<string> {
	const scope = await readCompanyScope(caller, input);
	if (typeof scope === 'string') return scope;
	const seenCount = await seeEverythingSaid(caller, scope);
	return `Marked seen on ${seenCount} goals and tasks.`;
}

function subjectsNamedIn(input: Record<string, unknown>): SeenSubject[] {
	const taskId = readOptionalText(input, 'taskId');
	const goalId = readOptionalText(input, 'goalId');
	const tasks: SeenSubject[] = taskId === null ? [] : [{ subjectKind: 'task', subjectId: taskId }];
	const goals: SeenSubject[] = goalId === null ? [] : [{ subjectKind: 'goal', subjectId: goalId }];
	return [...tasks, ...goals];
}
