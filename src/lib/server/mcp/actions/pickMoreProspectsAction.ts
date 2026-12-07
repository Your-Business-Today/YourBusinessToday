import { describePickMore } from '$lib/data/pickedProspects/pickMoreAnswer';
import { objectSchema } from '../actionTypes';
import { pickMoreReadingMilliseconds } from '$lib/data/pickedProspects/pickMoreTiming';
import { pickMoreProspects } from '$lib/server/pickedProspects/pickMoreProspects';
import type { McpAction } from '../actionTypes';

/** Picking more firms there and then, rather than waiting for the morning run. */
export const pickMoreProspectsAction: McpAction = {
	name: 'pick_more_prospects',
	area: 'clients',
	audience: 'staff',
	isWrite: true,
	summary: 'pick more firms to approach now, not only in the morning: reads more of the cash screen waiting longest, then picks from every accounts reading kept since the last pick, never a firm picked before',
	guidance:
		'Use it when the person wants more firms than the morning gave. Each call reads for about twenty seconds and answers within about half a minute, then lists only the firms it newly picked. ' +
		'A firm already on the picked list, drafted for or approached is never picked again, and one that asked to be left alone never is. ' +
		'When it says no screen is waiting, start a cash screen on a territory not screened yet and call it again. ' +
		'Then find the new firms’ emails (list_picked_prospects with needingEmail true) and draft their approaches.',
	inputSchema: objectSchema({}),
	run: async (caller) => describePickMore(await pickMoreProspects(caller.supabase, Date.now() + pickMoreReadingMilliseconds))
};
