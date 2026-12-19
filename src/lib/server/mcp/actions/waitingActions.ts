import { companyScopeFields } from './companyScopeField';
import { describeWaitingOnMe } from './describeWaitingOnMe';
import { readCompanyScope } from '../companyScopeAccess';
import { readWaitingOnMeAnswer } from './waitingOnMeAnswer';
import { objectSchema, readOptionalText, textField } from '../actionTypes';
import { setAsideNote } from './setAsideNote';
import { markSaidToMeSeenAction } from './saidToYouActions';
import type { McpAction } from '../actionTypes';

export const titleNameField = textField(
	'The first name people write in task titles for the person, such as Jeremy — leave ' +
		'out to use the first word of their account name'
);

export const waitingActions: McpAction[] = [
	{
		name: 'list_waiting_on_me',
		area: 'conversations',
		audience: 'everyone',
		isWrite: false,
		summary:
			'everything that needs you in one answer — the information and setup asked of you, what was said to you and not yet seen, ' +
			'the input asked of you on documents, ' +
			'your to-dos, and any open task still in your name — without moving the read marker',
		guidance:
			'Use it on a routine check, or whenever the person asks what needs them or what they owe: ' +
			'it reads only, so calling it again gives the same answer until something changes. Each ' +
			'question names the project, the goal or task, who asked and when; each task names its ' +
			'project and the latest message on it, with its date. Answer a question with post_message ' +
			'on the same goal or task; it leaves the list once the person it waits on has spoken there, ' +
			'or once its task is done. What was said to the person (an answer to their ask, a message opening with their ' +
			'name, a task given to them) stays until they speak there or mark_said_to_me_seen marks it seen, even when ' +
			'the thread says nobody is waiting. A task leaves it once it is done. A goal the person raised and ' +
			'never gave a task is listed first, so nothing they started is left half-made: give it its ' +
			'tasks or delete it with them. Work across several companies is shown company by company; ' +
			'organisationId narrows it to one. read_latest_messages is still how new messages are read.',
		inputSchema: objectSchema({
			name: titleNameField,
			...companyScopeFields
		}),
		run: async (caller, input) => {
			const scope = await readCompanyScope(caller, input);
			if (typeof scope === 'string') return scope;
			const answer = await readWaitingOnMeAnswer(caller, readOptionalText(input, 'name'), scope);
			return describeWaitingOnMe(answer, scope, caller.accountId) + setAsideNote(scope);
		}
	},
	markSaidToMeSeenAction
];
