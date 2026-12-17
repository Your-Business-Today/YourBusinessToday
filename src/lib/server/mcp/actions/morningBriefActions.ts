import { ukToday } from '$lib/data/ukClock';
import { briefEmailChoiceSentence, briefEmailChoiceWords, validateBriefEmailChoice } from '$lib/data/morningBrief/briefEmailChoiceWords';
import { readBriefEmailChoice, saveBriefEmailChoice } from '$lib/server/morningBrief/briefEmailChoice';
import { isSittingDirector } from '$lib/server/boardroom/isSittingDirector';
import { readMorningBrief } from '$lib/server/morningBrief/readMorningBrief';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { describeMorningBrief } from './describeMorningBrief';
import { organisationIdField } from './organisationDetailsFields';

const sameSite = '';
const isChosenField = { type: 'boolean', description: 'true to get the brief by email each morning from 7am UK time, false to stop it' };

export const morningBriefActions: McpAction[] = [
	{
		name: 'read_morning_brief',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary:
			"one organisation's morning brief, read from its own records with no AI model: cash at bank, money due in and out " +
			'this week, approvals waiting, deadlines and renewals coming, who is off today and unread chat, leaving out any ' +
			'module switched off or not yours to use, and whether it is emailed to you each morning',
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: async (caller, input) => {
			const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return noSuchOrganisation;
			const reader = { organisationId: organisation.id, accountId: caller.accountId };
			const [brief, isEmailChosen] = await Promise.all([
				readMorningBrief(caller.supabase, { visitor: caller, organisation, today: ukToday() }),
				readBriefEmailChoice(caller.supabase, reader)
			]);
			const choice = isEmailChosen ? briefEmailChoiceWords.chosen : briefEmailChoiceWords.notChosen;
			return `${describeMorningBrief(brief, caller.siteOrigin ?? sameSite)}\n\n${choice}`;
		}
	},
	{
		name: 'set_morning_brief_email',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary:
			"for a sitting director of the organisation's board: choose whether its morning brief is emailed to you each morning from 7am UK time, as plain figures " +
			'with a link to each, read as you may see it; the same choice as the press on the brief\'s page',
		inputSchema: objectSchema({ organisationId: organisationIdField, isChosen: isChosenField }, ['organisationId', 'isChosen']),
		run: async (caller, input) => {
			const isChosen = validateBriefEmailChoice(input.isChosen);
			if (isChosen === null) return briefEmailChoiceWords.refusal;
			const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return noSuchOrganisation;
			const reader = { organisationId: organisation.id, accountId: caller.accountId };
			const isDirector = await isSittingDirector(caller.supabase, reader);
			if (!isDirector) return briefEmailChoiceWords.notADirector;
			await saveBriefEmailChoice(caller.supabase, reader, isChosen);
			return briefEmailChoiceSentence(isChosen, organisation.name);
		}
	}
];
