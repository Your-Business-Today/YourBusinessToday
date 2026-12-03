import { approachStates } from '../approaches/approachRules';
import { formatBritishDate, formatUkDayAndTime } from '../britishDate';
import { pipelineStages, type PipelineStage } from './pipelineStages';
import { researchProgress } from '../prospectResearch/prospectFinding';
import { researchTopicOrder } from '../prospectResearch/researchTopics';
import type { PipelineFacts } from './pipelineFacts';

type LineWriter = (facts: PipelineFacts) => string;

function researchingLine(facts: PipelineFacts): string {
	const isStillResearching = facts.findingCount < researchTopicOrder.length;
	if (isStillResearching) return researchProgress(facts.findingCount);
	if (!facts.hasEmail) return 'Researched. No email on its own pages yet.';
	if (facts.approachState !== null) return 'Drafted before the research: to be written again from it.';
	return 'Researched. The email is written next.';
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
