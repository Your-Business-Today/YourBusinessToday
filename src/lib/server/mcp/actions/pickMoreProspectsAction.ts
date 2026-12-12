import { objectSchema } from '../actionTypes';
import { pickMoreNowSourceName } from '$lib/server/pickedProspects/pickMoreNowSource';
import { startFromConnector } from '$lib/server/backgroundRuns/startFromConnector';
import type { McpAction } from '../actionTypes';

const pickingMore = { what: 'Picking more firms', readItWith: 'list_picked_prospects with needingEmail true' };

/** Picking more firms there and then, rather than waiting for the morning run, in the background beside the Pipeline's own button. */
export const pickMoreProspectsAction: McpAction = {
	name: 'pick_more_prospects',
	area: 'clients',
	audience: 'staff',
	isWrite: true,
	summary: 'pick more firms to approach now, in the background, not only in the morning: reads more of the cash screen waiting longest, then picks from every accounts reading kept since the last pick, never a firm picked before',
	guidance:
		'Use it when the person wants more firms than the morning gave. It answers in seconds and the picking runs in the background for up to five minutes, ' +
		'the same run as the Pick more now button on the Pipeline, whose progress shows there; a call while one runs starts nothing. ' +
		'A firm already on the picked list, drafted for or approached is never picked again, and one that asked to be left alone never is. ' +
		'When the run before says no screen is waiting, start a cash screen on a territory not screened yet and call it again. ' +
		'Then find the new firms’ emails (list_picked_prospects with needingEmail true) and draft their approaches.',
	inputSchema: objectSchema({}),
	run: async (caller) => startFromConnector(caller, pickMoreNowSourceName, pickingMore)
};
