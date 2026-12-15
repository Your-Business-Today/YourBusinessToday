import { aiFirstMapSeenSentence } from '$lib/data/workflowMap/aiFirstMapSeen';
import { confirmationOf } from '$lib/data/workflowMap/mapConfirmationsOf';
import { currentView, mapViews, type MapView } from '$lib/data/workflowMap/currentMap';
import { isRefused, readChoice } from '$lib/server/filing/filedText';
import { readAiFirstMapSighting } from '$lib/server/workflowMap/aiFirstMapFirstSeen';
import { readConfirmedMapVersions } from '$lib/server/workflowMap/readConfirmedMapVersions';
import { readOrganisationWorkflowMaps } from '$lib/server/workflowMap/readOrganisationWorkflowMaps';
import { readMapVocabulary } from '$lib/server/businessBrain/readMapVocabulary';
import { readStationStandings } from '$lib/server/workflowMap/readStationStandings';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { contextOrganisation } from './contextOrganisation';
import { describeCurrentWorkflowMap } from './describeCurrentWorkflowMap';
import { describeWorkflowMap, noWorkflowMapYet } from './describeWorkflowMap';
import { phrasesNotWordsSection } from './mapDomainJoinSections';
import type { McpCaller } from '../resolveMcpCaller';

/** read_workflow_map: each map asked for, the filed ones described whole and closed with what the glossary does not hold, Current worked out between them. */
export async function readWorkflowMapAnswer(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await contextOrganisation(caller, input);
	if (typeof organisation === 'string') return organisation;
	const views = viewsAskedFor(input.stage);
	if (isRefused(views)) return views.refusal;
	const [maps, confirmed, vocabulary, firstSeenAt] = await Promise.all([
		readOrganisationWorkflowMaps(caller.supabase, organisation.id),
		readConfirmedMapVersions(caller.supabase, organisation.id),
		readMapVocabulary(caller.supabase, organisation.id),
		readAiFirstMapSighting(supabaseServiceClient(), organisation.id)
	]);
	const productNames = new Map(Object.entries(maps.productNames));
	const sections = views.map(async (view) => {
		if (view === currentView) return describeCurrentWorkflowMap(organisation.name, maps, productNames);
		const map = maps[view];
		if (map === null) return noWorkflowMapYet(organisation.name, view);
		const standings = await readStationStandings(caller.supabase, organisation.id, map);
		const described = describeWorkflowMap(organisation.name, map, { productNames, standings, confirmation: confirmationOf(confirmed, map) });
		return [described, phrasesNotWordsSection(map, vocabulary)].join('\n\n');
	});
	const seen = firstSeenAt === null ? [] : [aiFirstMapSeenSentence(firstSeenAt)];
	return [...(await Promise.all(sections)), ...seen].join('\n\n');
}

function viewsAskedFor(value: unknown): MapView[] | { refusal: string } {
	if (value === undefined || value === null || value === '') return [...mapViews];
	const view = readChoice(value, mapViews, 'stage');
	if (isRefused(view)) return view;
	return [view];
}
