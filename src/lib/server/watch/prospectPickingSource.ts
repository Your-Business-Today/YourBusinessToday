import { pickProspects } from '$lib/server/pickedProspects/pickProspects';
import type { WatchSource } from './watchSource';

export const prospectPickingSourceName = 'prospect_picking';

/** Picks the firms worth approaching, in any trade, from the accounts readings kept since it last ran. */
export const prospectPickingSource: WatchSource = {
	name: prospectPickingSourceName,
	summary: 'picks the active limited companies with enough cash at bank and a staff count in the band, from the accounts readings already kept',
	run: pickProspects
};
