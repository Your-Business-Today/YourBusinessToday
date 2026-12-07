import { approachStates, type ApproachState } from '../approaches/approachRules';
import { pipelineStages, type PipelineStage } from './pipelineStages';
import { researchTopicOrder } from '../prospectResearch/researchTopics';

/**
 * What is known of one picked firm's way through the pipeline: its research, its latest approach and any reply. A
 * firm linked with others carries the group's email: the firm it is addressed to, and whether it is regarding
 * exactly the firms linked now, and the place it holds among the emails ready, when someone has given it one.
 */
export type PipelineFacts = {
	companyNumber: string;
	pickedAt: string;
	hasEmail: boolean;
	findingCount: number;
	fit: number | null;
	isSuppressed: boolean;
	approachState: ApproachState | null;
	isWrittenFromResearch: boolean;
	subject: string;
	sentAt: string | null;
	draftedAt: string | null;
	readyRank: number | null;
	emailedCompanyNumber: string | null;
	coveredCompanyNumbers: string[];
	isWrittenForLinkedFirms: boolean;
	hasReplied: boolean;
	replySummary: string;
	meetingAt: string | null;
};

/** The facts of a firm picked and nothing more, for the reader to fill in from what it found. */
export const nothingYet = {
	findingCount: 0,
	fit: null,
	isSuppressed: false,
	approachState: null,
	isWrittenFromResearch: false,
	subject: '',
	sentAt: null,
	draftedAt: null,
	readyRank: null,
	emailedCompanyNumber: null,
	coveredCompanyNumbers: [],
	isWrittenForLinkedFirms: true,
	hasReplied: false,
	replySummary: '',
	meetingAt: null
};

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
	const isWrittenFromWhatIsKept = facts.isWrittenFromResearch && facts.isWrittenForLinkedFirms;
	if (isResearched && isWaitingToGo && isWrittenFromWhatIsKept) return pipelineStages.readyToSend;
	return pipelineStages.researching;
}
