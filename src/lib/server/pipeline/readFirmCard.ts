import type { SupabaseClient } from '@supabase/supabase-js';
import { emailedElsewhere, pipelineLineOf, sharedLine } from '$lib/data/pipeline/pipelineLine';
import { findingsInOrder } from '$lib/data/prospectResearch/prospectFinding';
import { historyOf } from '$lib/data/pipeline/firmHistory';
import { isAddedSince } from '$lib/data/prospectContext/contextItem';
import { changesKeptFor } from '$lib/server/changes/changesKeptFor';
import { readDiscussion } from '$lib/server/approachDiscussion/readDiscussion';
import { readApproachPicture } from '$lib/server/approaches/pictures/pictureWriter';
import { readTestLabel } from '$lib/server/approaches/approachTestLabelWriter';
import { readFollowUps } from '$lib/server/followUps/followUpWriter';
import { readFindings } from '$lib/server/prospectResearch/findingWriter';
import { readFirmContext } from '$lib/server/prospectContext/contextWriter';
import { readFirmStanding } from './readFirmStanding';
import { readKeyFinancials } from '$lib/server/prospectSummary/readKeyFinancials';
import { readSummary } from '$lib/server/prospectSummary/summaryWriter';
import { readLinkedFirms } from '$lib/server/prospectLinks/readLinkedFirms';
import { readWayIn } from '$lib/server/pickedProspects/readWayIn';
import { stageOf, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';
import { whyPicked } from '$lib/data/pickedProspects/whyPicked';
import type { FirmCard } from '$lib/data/pipeline/firmCard';
import type { LinkedFirm } from '$lib/data/prospectLinks/linkedFirm';
import type { NamedRoute } from '$lib/server/network/readNetwork';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
import type { PipelineStage } from '$lib/data/pipeline/pipelineStages';

/** The card as the server reads it, the route still named so a Claude can read it step by step. */
export type FirmCardReading = Omit<FirmCard, 'route'> & { namedRoute: NamedRoute | null };

/**
 * Everything one firm's card shows: its stage, its key financials and summary, its five findings, the warmest way in, the firms it is linked with
 * and the latest email, which is the one written for them all, with its discussion.
 */
export async function readFirmCard(supabase: SupabaseClient, prospect: PickedProspect): Promise<FirmCardReading> {
	const { companyNumber } = prospect;
	const linked = await readLinkedFirms(supabase, companyNumber);
	const [findings, standing, wayIn, context, ranked, changes] = await Promise.all([
		readFindings(supabase, companyNumber),
		readFirmStanding(supabase, prospect, linked),
		readWayIn(supabase, prospect),
		readFirmContext(supabase, companyNumber),
		readRankedOn(supabase, prospect),
		changesKeptFor(supabase, companyNumber)
	]);
	const { facts, approach, after } = standing;
	const stage = stageOf(facts);
	const name = prospect.name === '' ? companyNumber : prospect.name;
	const hasContextSinceEmail = approach !== null && approach.sentAt === null && isAddedSince(context, approach.draftedAt);
	const shown = { line: lineOf(facts, stage, linked), whyPicked: whyPicked(prospect), research: findingsInOrder(findings), people: wayIn.directors, linked, context, hasContextSinceEmail };
	const { invitation } = after;
	const links = { leadHref: prospect.clientId === null ? null : `/clients/${prospect.clientId}`, meetingHref: invitation === null ? null : `/clients/meetings/${invitation.id}` };
	const approachId = approach?.id ?? null;
	const [discussion, testLabel, picture, followUps] = await Promise.all([readDiscussion(supabase, approachId), readTestLabel(supabase, approachId), readApproachPicture(supabase, approachId), readFollowUps(supabase, approachId)]);
	return { companyNumber, name, stage, ...ranked, ...shown, history: historyOf({ ...after, approach, followUps }), changes, ...links, namedRoute: wayIn.route, approach, picture, testLabel, followUps, discussion };
}

/** What the firm is ranked on: its key financials and the summary kept of its findings. */
async function readRankedOn(supabase: SupabaseClient, prospect: PickedProspect): Promise<Pick<FirmCard, 'financials' | 'summary'>> {
	const [financials, summary] = await Promise.all([readKeyFinancials(supabase, prospect), readSummary(supabase, prospect.companyNumber)]);
	return { financials, summary };
}

function lineOf(facts: PipelineFacts, stage: PipelineStage, linked: LinkedFirm[]): string {
	const ownLine = pipelineLineOf(facts, stage);
	const emailed = emailedElsewhere(facts);
	if (emailed === null) return ownLine;
	const emailedName = linked.find((firm) => firm.companyNumber === emailed)?.name ?? emailed;
	return sharedLine(emailedName, ownLine);
}
