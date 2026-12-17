import type { ApproachState, BatchOutcome } from './approachRules';
import type { ParagraphFinding } from '../prospectResearch/researchTopics';

/**
 * One approach email as a Claude drafted it for a picked firm, with the finding each paragraph used; null on drafts
 * from before research. It names the linked firms it is regarding besides the one it is addressed to.
 */
export type ApproachDraft = {
	companyNumber: string;
	toEmail: string;
	subject: string;
	body: string;
	paragraphFindings: ParagraphFinding[] | null;
	coveredCompanyNumbers: string[];
};

/** An approach email in a batch, with the firm's name from the register and where it has got to. */
export type ProspectApproach = ApproachDraft & {
	id: string;
	batchId: string;
	firmName: string;
	state: ApproachState;
	draftedAt: string;
	draftedBy: string | null;
	sentAt: string | null;
	optedOutAt: string | null;
	optOutToken: string;
	redraftAskedAt: string | null;
	redraftNote: string | null;
};

/** A batch of approaches: the open one being drafted into, or one reviewed, with how many of its emails went. */
export type ApproachBatch = {
	id: string;
	openedAt: string;
	outcome: BatchOutcome | null;
	reviewedAt: string | null;
	isSentAutomatically: boolean;
};

/** The one switch: whether the daily run sends the open batch without anyone reviewing it, and who last moved it; and the most a day the hourly sending keeps to, when a person set a pace. */
export type ApproachSending = { isAutomatic: boolean; switchedBy: string | null; switchedAt: string | null; dailyPace: number | null };
