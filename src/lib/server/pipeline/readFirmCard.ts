import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from '$lib/server/approaches/approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import { findingsInOrder } from '$lib/data/prospectResearch/prospectFinding';
import { pipelineLineOf } from '$lib/data/pipeline/pipelineLine';
import { isAddedSince } from '$lib/data/prospectContext/contextItem';
import { readFirmContext } from '$lib/server/prospectContext/contextWriter';
import { readFindings } from '$lib/server/prospectResearch/findingWriter';
import { readWayIn } from '$lib/server/pickedProspects/readWayIn';
import { historyOf } from '$lib/data/pipeline/firmHistory';
import { readFirmAfterTheEmail } from './readFirmAfterTheEmail';
import { nothingYet, stageOf } from '$lib/data/pipeline/pipelineFacts';
import type { FirmCard } from '$lib/data/pipeline/firmCard';
import type { NamedRoute } from '$lib/server/network/readNetwork';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
import type { ProspectApproach } from '$lib/data/approaches/approach';

/** The card as the server reads it, the route still named so a Claude can read it step by step. */
export type FirmCardReading = Omit<FirmCard, 'route'> & { namedRoute: NamedRoute | null };

/** Everything one firm's card shows: its stage, its five findings, the warmest way in and its latest email. */
export async function readFirmCard(supabase: SupabaseClient, prospect: PickedProspect): Promise<FirmCardReading> {
	const { companyNumber } = prospect;
	const [findings, approach, after, wayIn, context] = await Promise.all([
		readFindings(supabase, companyNumber),
		readLatestApproach(supabase, companyNumber),
		readFirmAfterTheEmail(supabase, companyNumber),
		readWayIn(supabase, prospect),
		readFirmContext(supabase, companyNumber)
	]);
	const approachFacts = approach === null ? {} : approachFactsOfDraft(approach);
	const firm = { companyNumber, pickedAt: prospect.pickedAt, hasEmail: prospect.email !== '' };
	const { invitation, suppression } = after;
	const reply = invitation === null ? {} : { hasReplied: true, replySummary: invitation.replySummary, meetingAt: invitation.meetingAt };
	const facts = { ...firm, ...nothingYet, findingCount: findings.length, isSuppressed: suppression !== null, ...approachFacts, ...reply };
	const stage = stageOf(facts);
	const name = prospect.name === '' ? companyNumber : prospect.name;
	const hasContextSinceEmail = approach !== null && approach.sentAt === null && isAddedSince(context, approach.draftedAt);
	const shown = { line: pipelineLineOf(facts, stage), research: findingsInOrder(findings), people: wayIn.directors, context, hasContextSinceEmail };
	const links = { leadHref: prospect.clientId === null ? null : `/clients/${prospect.clientId}`, meetingHref: invitation === null ? null : `/clients/meetings/${invitation.id}` };
	return { companyNumber, name, stage, ...shown, history: historyOf({ ...after, approach }), ...links, namedRoute: wayIn.route, approach };
}

function approachFactsOfDraft(approach: ProspectApproach) {
	const isWrittenFromResearch = approach.paragraphFindings !== null;
	return { approachState: approach.state, isWrittenFromResearch, subject: approach.subject, sentAt: approach.sentAt };
}

async function readLatestApproach(supabase: SupabaseClient, companyNumber: string): Promise<ProspectApproach | null> {
	const query = supabase.from(approachTables.approaches).select(approachColumns).eq('company_number', companyNumber).neq('state', approachStates.removed);
	const { data, error } = await query.order('drafted_at', { ascending: false }).limit(1).maybeSingle();
	if (error) throw error;
	return data === null ? null : parseApproachRow(data);
}
