import type { SupabaseClient } from '@supabase/supabase-js';
import { checkCompanyOnOpening } from '$lib/server/changes/checkCompanyOnOpening';
import { describeNextSending } from '$lib/data/approaches/nextSending';
import { ukClockAt } from '$lib/data/ukClock';
import { districtsAsked, isPipelineStage, openingStage, type PipelineStage } from '$lib/data/pipeline/pipelineStages';
import { readSendingStanding } from '$lib/server/approaches/readSendingStanding';
import { normaliseCompanyNumber } from '$lib/data/prospectRules';
import { readFirmCard } from './readFirmCard';
import { readPickedProspect } from '$lib/server/pickedProspects/readPickedProspects';
import { readPipeline } from './readPipeline';
import { showRoute } from '$lib/data/routeDisplay';
import type { FirmCard } from '$lib/data/pipeline/firmCard';

/** The stage the address asks for, or the stage the Pipeline opens on. */
export function stageAsked(url: URL): PipelineStage {
	const asked = url.searchParams.get('stage') ?? '';
	return isPipelineStage(asked) ? asked : openingStage;
}

/** Everything the Pipeline shows: the stage's firms and counts, the open firm's card, the first firm's when none is asked for, how sending stands, and when the next hourly sending is. */
export async function loadPipelinePage(supabase: SupabaseClient, url: URL) {
	const stage = stageAsked(url);
	const [view, sending] = await Promise.all([readPipeline(supabase, stage, districtsAsked(url)), readSendingStanding(supabase)]);
	const firstFirm = view.rows[0]?.companyNumber ?? null;
	const card = await openCard(supabase, url.searchParams.get('firm') ?? firstFirm);
	return { view, card, sending, nextSending: describeNextSending(ukClockAt(new Date())) };
}

/** The card of the firm the address opens, checked for changes as it is opened and shown as the page draws it; null when none is open or YBT never picked it. */
export async function openCard(supabase: SupabaseClient, companyNumber: string | null): Promise<FirmCard | null> {
	if (companyNumber === null) return null;
	const prospect = await readPickedProspect(supabase, normaliseCompanyNumber(companyNumber));
	if (prospect === null) return null;
	await checkCompanyOnOpening(prospect.companyNumber);
	const { namedRoute, ...card } = await readFirmCard(supabase, prospect);
	return { ...card, route: namedRoute === null ? null : showRoute(namedRoute) };
}
