import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from '$lib/server/approaches/approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import { countFindings } from '$lib/server/prospectResearch/findingWriter';
import { groupsOf } from '$lib/data/prospectLinks/linkGroups';
import { nothingYet, type PipelineFacts } from '$lib/data/pipeline/pipelineFacts';
import { readFirmAfterTheEmail, type AfterTheEmail } from './readFirmAfterTheEmail';
import { readReceivedReplyFactsOf, type ReceivedReplyFacts } from './readReceivedReplyFacts';
import { shareGroupFacts } from '$lib/data/prospectLinks/groupFacts';
import type { LinkedFirm } from '$lib/data/prospectLinks/linkedFirm';
import type { PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
import type { ProspectApproach } from '$lib/data/approaches/approach';

/** Where one firm stands: its facts with its group's email and reply shared in, that email, and what came after it. */
export type FirmStanding = { facts: PipelineFacts; approach: ProspectApproach | null; after: AfterTheEmail };

type Kept = { approaches: Map<string, ProspectApproach>; findingCounts: Map<string, number>; skipped: Set<string> };

/** One firm's standing on the Pipeline, read with the firms it is linked with, since they move through it as one. */
export async function readFirmStanding(supabase: SupabaseClient, prospect: PickedProspect, linked: LinkedFirm[]): Promise<FirmStanding> {
	const { companyNumber } = prospect;
	const linkedNumbers = linked.map((firm) => firm.companyNumber);
	const members = [companyNumber, ...linkedNumbers];
	const [approaches, after, findingCounts, received] = await Promise.all([
		readLatestApproaches(supabase, members),
		readFirmAfterTheEmail(supabase, companyNumber, linkedNumbers),
		countFindings(supabase, members),
		readReceivedReplyFactsOf(supabase, members)
	]);
	const skippedLinked = linked.filter((firm) => firm.isSkipped).map((firm) => firm.companyNumber);
	const skipped = new Set(after.suppression === null ? skippedLinked : [companyNumber, ...skippedLinked]);
	const memberFacts = members.map((member) => factsOfMember(member, { approaches, findingCounts, skipped }));
	const oneGroup = groupsOf(members.map((member) => ({ companyNumber: member, groupKey: companyNumber })));
	const [shared] = shareGroupFacts(memberFacts, oneGroup);
	const facts = { ...shared, pickedAt: prospect.pickedAt, hasEmail: prospect.email !== '', ...receivedUnlessSuppressed(received, after), ...replyFactsOf(after) };
	const approach = approaches.get(facts.emailedCompanyNumber ?? companyNumber) ?? null;
	return { facts, approach, after };
}

function factsOfMember(companyNumber: string, { approaches, findingCounts, skipped }: Kept): PipelineFacts {
	const approach = approaches.get(companyNumber);
	const written = approach === undefined ? {} : approachFactsOf(approach);
	const kept = { findingCount: findingCounts.get(companyNumber) ?? 0, isSuppressed: skipped.has(companyNumber) };
	return { companyNumber, pickedAt: '', hasEmail: false, ...nothingYet, ...kept, ...written };
}

function approachFactsOf(approach: ProspectApproach) {
	const { state, subject, sentAt, draftedAt, companyNumber, coveredCompanyNumbers } = approach;
	const isWrittenFromResearch = approach.paragraphFindings !== null;
	return { approachState: state, isWrittenFromResearch, subject, sentAt, draftedAt, emailedCompanyNumber: companyNumber, coveredCompanyNumbers };
}

function receivedUnlessSuppressed(received: ReceivedReplyFacts | null, { suppression }: AfterTheEmail): Partial<ReceivedReplyFacts> {
	if (received === null || suppression !== null) return {};
	return received;
}

function replyFactsOf({ invitation }: AfterTheEmail) {
	if (invitation === null) return {};
	return { hasReplied: true, replySummary: invitation.replySummary, meetingAt: invitation.meetingAt };
}

async function readLatestApproaches(supabase: SupabaseClient, companyNumbers: string[]): Promise<Map<string, ProspectApproach>> {
	const live = supabase.from(approachTables.approaches).select(approachColumns).in('company_number', companyNumbers).neq('state', approachStates.removed);
	const { data, error } = await live.order('drafted_at');
	if (error) throw error;
	return new Map(data.map(parseApproachRow).map((approach) => [approach.companyNumber, approach]));
}
