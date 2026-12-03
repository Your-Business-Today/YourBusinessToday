import type { SupabaseClient } from '@supabase/supabase-js';
import { draftsByFirm } from '$lib/data/approaches/draftsByFirm';
import { findingsInOrder } from '$lib/data/prospectResearch/prospectFinding';
import { loadApproachesPage } from '$lib/server/approaches/loadApproachesPage';
import { readFindings } from '$lib/server/prospectResearch/findingWriter';
import { readWayIn } from './readWayIn';
import { showRoute } from '$lib/data/routeDisplay';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';

/** Everything a picked firm's page shows: the firm, its research, its directors, the warmest way in to any of them and its drafts. */
export async function loadPickedFirm(supabase: SupabaseClient, prospect: PickedProspect) {
	const [{ directors, unreadReason, route }, { approaches }, findings] = await Promise.all([
		readWayIn(supabase, prospect),
		loadApproachesPage(supabase),
		readFindings(supabase, prospect.companyNumber)
	]);
	const drafts = draftsByFirm(approaches).get(prospect.companyNumber) ?? [];
	const research = findingsInOrder(findings);
	return { prospect, directors, unreadReason, route: route === null ? null : showRoute(route), drafts, research };
}
