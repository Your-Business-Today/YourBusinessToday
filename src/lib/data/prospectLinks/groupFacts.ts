import { approachStates } from '../approaches/approachRules';
import { firmsToCover, isRegardingFirms, type LinkGroups } from './linkGroups';
import type { PipelineFacts } from '../pipeline/pipelineFacts';

type ApproachOfGroup = Pick<PipelineFacts, 'approachState' | 'isWrittenFromResearch' | 'subject' | 'sentAt' | 'draftedAt' | 'readyRank' | 'coveredCompanyNumbers' | 'findingCount'>;
type ReplyOfGroup = Pick<PipelineFacts, 'hasReplied' | 'replySummary' | 'meetingAt'>;

function hasGone(facts: PipelineFacts): boolean {
	return facts.approachState === approachStates.sent;
}

function hasEmailWritten(facts: PipelineFacts): boolean {
	return facts.approachState !== null && facts.approachState !== approachStates.withheld;
}

function latestFirst(first: PipelineFacts, second: PipelineFacts): number {
	return (second.draftedAt ?? '').localeCompare(first.draftedAt ?? '');
}

/** The firm whose email speaks for the group: one that has gone, else the latest written; null when none is written. */
export function speakingFirm(members: PipelineFacts[]): PipelineFacts | null {
	const written = members.filter(hasEmailWritten).sort(latestFirst);
	return written.find(hasGone) ?? written[0] ?? null;
}

function approachOf(speaker: PipelineFacts): ApproachOfGroup {
	const { approachState, isWrittenFromResearch, subject, sentAt, draftedAt, readyRank, coveredCompanyNumbers, findingCount } = speaker;
	return { approachState, isWrittenFromResearch, subject, sentAt, draftedAt, readyRank, coveredCompanyNumbers, findingCount };
}

function replyOf(members: PipelineFacts[]): ReplyOfGroup | null {
	const replied = members.find((member) => member.hasReplied) ?? null;
	if (replied === null) return null;
	return { hasReplied: true, replySummary: replied.replySummary, meetingAt: replied.meetingAt };
}

function sharedFacts(firm: PipelineFacts, members: PipelineFacts[], toCover: string[]): PipelineFacts {
	const speaker = speakingFirm(members);
	const reply = replyOf(members) ?? {};
	if (speaker === null) return { ...firm, ...reply };
	const isWrittenForLinkedFirms = hasGone(speaker) || isRegardingFirms(speaker.coveredCompanyNumbers, toCover);
	return { ...firm, ...approachOf(speaker), ...reply, emailedCompanyNumber: speaker.companyNumber, isWrittenForLinkedFirms };
}

/**
 * Every firm with its group's email and reply in place of its own, since linked firms move through the Pipeline as
 * one; an email not regarding exactly the firms linked now is marked to be written again.
 */
export function shareGroupFacts(firms: PipelineFacts[], groups: LinkGroups): PipelineFacts[] {
	const byNumber = new Map(firms.map((firm) => [firm.companyNumber, firm]));
	const suppressed = new Set(firms.filter((firm) => firm.isSuppressed).map((firm) => firm.companyNumber));
	return firms.map((firm) => {
		const others = (groups.get(firm.companyNumber) ?? []).flatMap((other) => byNumber.get(other) ?? []);
		const speaker = speakingFirm([firm, ...others]);
		const toCover = firmsToCover(speaker?.companyNumber ?? firm.companyNumber, groups, suppressed);
		return sharedFacts(firm, [firm, ...others], toCover);
	});
}
