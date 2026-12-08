import { approachStates } from '../approaches/approachRules';
import { formatBritishDate, formatUkDayAndTime } from '../britishDate';
import { pipelineStages, type PipelineStage } from './pipelineStages';
import { researchProgress } from '../prospectResearch/prospectFinding';
import { researchTopicOrder } from '../prospectResearch/researchTopics';
import { needsEmailFoundByHand } from './researchingOrder';
import type { PipelineFacts } from './pipelineFacts';

type LineWriter = (facts: PipelineFacts) => string;

function researchingLine(facts: PipelineFacts): string {
	const isStillResearching = facts.findingCount < researchTopicOrder.length;
	if (isStillResearching) return researchProgress(facts.findingCount);
	if (facts.approachState !== null) return draftedLine(facts);
	if (needsEmailFoundByHand(facts)) return `Researched, fit ${facts.fit} of 5. No email on its own pages: find one by hand.`;
	if (!facts.hasEmail) return `Researched${fitWords(facts)}. No email on its own pages yet.`;
	return 'Researched. The email is written next.';
}

function fitWords({ fit }: PipelineFacts): string {
	return fit === null ? '' : `, fit ${fit} of 5`;
}

function draftedLine(facts: PipelineFacts): string {
	if (!facts.isWrittenFromResearch) return 'Drafted before the research: to be written again from it.';
	return 'Its linked companies changed after the email was written: to be written again regarding them all.';
}

function readyLine(facts: PipelineFacts): string {
	const isFailed = facts.approachState === approachStates.failed;
	if (isFailed) return 'Sending failed. Ready to try again.';
	return facts.subject;
}

function sentLine(facts: PipelineFacts): string {
	if (facts.sentAt === null) return 'Sent. No reply yet.';
	return `Sent ${formatBritishDate(facts.sentAt)}. No reply yet.`;
}

function meetingLine(facts: PipelineFacts): string {
	if (facts.meetingAt === null) return '';
	return `Meeting ${formatUkDayAndTime(facts.meetingAt)}.`;
}

const lineWriters: Record<PipelineStage, LineWriter> = {
	[pipelineStages.researching]: researchingLine,
	[pipelineStages.readyToSend]: readyLine,
	[pipelineStages.sent]: sentLine,
	[pipelineStages.replied]: (facts) => facts.replySummary,
	[pipelineStages.meetingBooked]: meetingLine,
	[pipelineStages.skipped]: () => 'Skipped. It is not written to again.'
};

/** The one line a firm's row says beside its name: what is happening to it at its stage. */
export function pipelineLineOf(facts: PipelineFacts, stage: PipelineStage): string {
	return lineWriters[stage](facts);
}

/** The firm, other than this one, that the group's email is addressed to; null when the email is its own or there is none. */
export function emailedElsewhere({ emailedCompanyNumber, companyNumber }: PipelineFacts): string | null {
	const isItsOwn = emailedCompanyNumber === null || emailedCompanyNumber === companyNumber;
	return isItsOwn ? null : emailedCompanyNumber;
}

/** The line of a firm whose email is addressed to a firm it is linked with: "One email with Craggy Island: …". */
export function sharedLine(emailedName: string, line: string): string {
	return `One email with ${emailedName}: ${line}`;
}

/** Where a firm came from and when, beneath its name: "KT1 · picked 3 Dec 2026"; the day alone for a firm the register does not place. */
export function pickedFromLine(outcode: string, pickedAt: string): string {
	const pickedOn = formatBritishDate(pickedAt);
	return outcode === '' ? `Picked ${pickedOn}` : `${outcode} · picked ${pickedOn}`;
}
