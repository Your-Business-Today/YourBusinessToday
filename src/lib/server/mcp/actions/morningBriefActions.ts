import { ukToday } from '$lib/data/ukClock';
import { readMorningBrief } from '$lib/server/morningBrief/readMorningBrief';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { describeMorningBrief } from './describeMorningBrief';
import { organisationIdField } from './organisationDetailsFields';

const sameSite = '';

export const morningBriefActions: McpAction[] = [
	{
		name: 'read_morning_brief',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary:
			"one organisation's morning brief, read from its own records with no AI model: cash at bank, money due in and out " +
			'this week, approvals waiting, deadlines and renewals coming, who is off today and unread chat, leaving out any ' +
			'module switched off or not yours to use',
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: async (caller, input) => {
			const organisation = await reachableOrganisation(caller, readText(input, 'organisationId'));
			if (organisation === null) return noSuchOrganisation;
			const brief = await readMorningBrief(caller.supabase, { visitor: caller, organisation, today: ukToday() });
			return describeMorningBrief(brief, caller.siteOrigin ?? sameSite);
		}
	}
];
