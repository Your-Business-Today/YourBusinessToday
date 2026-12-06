import { oneItemAtATime, validateShowEverything, showEverythingField } from './showEverythingField';
import { companyScopeFields } from './companyScopeField';
import { describeYbtSummary } from './describeYbtSummary';
import { objectSchema, readOptionalText } from '../actionTypes';
import { onlyWhatIAskedForField, isNarrowedToOwnAsks } from './chaseScopeField';
import { readCompanyScope } from '../companyScopeAccess';
import { readYbtSummary } from './ybtSummary';
import { companiesOfTodos, splitByCompany } from '$lib/server/owed/companyGroups';
import { titleNameField } from './waitingActions';
import { setAsideNote } from './setAsideNote';
import type { McpAction } from '../actionTypes';

export const summaryActions: McpAction[] = [
	{
		name: 'read_ybt_summary',
		area: 'conversations',
		audience: 'everyone',
		isWrite: false,
		summary:
			'the YBT summary — the information and setup waiting on you and your to-dos, ' +
			'across every project, then who to chase, and how to walk the person through them',
		guidance:
			'Left as it is, it gives the one item to raise now, as what_do_i_need_to_do does. With ' +
			'showEverything true, only when the person asks to see everything at once, its answer opens with ' +
			'how to give the summary: information one question at a time, setup as a checklist, ' +
			'then their tasks and to-dos, then who to chase. Building is never listed: it is ' +
			'Claude’s. It holds what list_waiting_on_me holds, by kind, bugs first. Who to chase is read ' +
			'from the same calculation for everyone else on their projects, so it lists exactly what each ' +
			'person’s own summary lists; onlyWhatIAskedFor narrows it to what they asked for. Work across ' +
			'several companies is shown company by company; organisationId narrows it to one.',
		inputSchema: objectSchema({
			name: titleNameField,
			onlyWhatIAskedFor: onlyWhatIAskedForField,
			showEverything: showEverythingField,
			...companyScopeFields
		}),
		run: async (caller, input) => {
			const isShowingEverything = validateShowEverything(input);
			if (typeof isShowingEverything === 'string') return isShowingEverything;
			const scope = await readCompanyScope(caller, input);
			if (typeof scope === 'string') return scope;
			if (!isShowingEverything) return oneItemAtATime(caller, scope);
			const request = { titleName: readOptionalText(input, 'name'), scope, isOnlyAskedByViewer: isNarrowedToOwnAsks(input) };
			const whole = await readYbtSummary(caller, request);
			const groups = await splitByCompany(caller.supabase, scope, companiesOfTodos(whole.todos));
			return describeYbtSummary(whole, groups, scope, caller.accountId) + setAsideNote(scope);
		}
	}
];
