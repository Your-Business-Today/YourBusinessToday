import { approachStates, type ApproachState } from '../approaches/approachRules';
import { pipelineStages, type PipelineStage } from './pipelineStages';
import { researchTopicOrder } from '../prospectResearch/researchTopics';

/** What is known of one picked firm's way through the pipeline: its research, its latest approach and any reply. */
export type PipelineFacts = {
	companyNumber: string;
	pickedAt: string;
	hasEmail: boolean;
	findingCount: number;
	isSuppressed: boolean;
	approachState: ApproachState | null;
	isWrittenFromResearch: boolean;
	subject: string;
	sentAt: string | null;
	hasReplied: boolean;
	replySummary: string;
	meetingAt: string | null;
};

/** The facts of a firm picked and nothing more, for the reader to fill in from what it found. */
export const nothingYet = { findingCount: 0, isSuppressed: false, approachState: null, isWrittenFromResearch: false, subject: '', sentAt: null, hasReplied: false, replySummary: '', meetingAt: null };

/** The stage the facts put a firm at, the latest step it has reached deciding. */
export function stageOf(facts: PipelineFacts): PipelineStage {
	if (facts.meetingAt !== null) return pipelineStages.meetingBooked;
	if (facts.hasReplied) return pipelineStages.replied;
	if (facts.isSuppressed) return pipelineStages.skipped;
	const state = facts.approachState;
	if (state === approachStates.sent) return pipelineStages.sent;
	if (state === approachStates.withheld) return pipelineStages.skipped;
	const isResearched = facts.findingCount >= researchTopicOrder.length;
	const isWaitingToGo = state === approachStates.drafted || state === approachStates.failed;
	if (isResearched && isWaitingToGo && facts.isWrittenFromResearch) return pipelineStages.readyToSend;
	return pipelineStages.researching;
}
