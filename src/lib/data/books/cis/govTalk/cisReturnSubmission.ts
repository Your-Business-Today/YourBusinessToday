import type { TaxMonth } from '../taxMonths';

/** Where a CIS300 sent to HMRC stands: waiting for HMRC's answer, accepted, or refused. */
export const CisSubmissionStanding = { waiting: 'waiting', accepted: 'accepted', refused: 'refused' } as const;
export type CisSubmissionStanding = (typeof CisSubmissionStanding)[keyof typeof CisSubmissionStanding];

/** A tax month's CIS300 as sent to HMRC, as books_cis_return_submissions keeps it (migration 0501). */
export type CisReturnSubmission = {
	id: string;
	taxMonth: TaxMonth;
	correlationId: string;
	pollAddress: string | null;
	pollIntervalSeconds: number;
	standing: CisSubmissionStanding;
	hmrcAnswer: string;
	irmark: string;
	isTest: boolean;
	sentAt: string;
	answeredAt: string | null;
};

/** The limits of the columns YBT writes from HMRC's answer, which the answer is checked against before it is kept. */
export const cisSubmissionLimits = { longestCorrelationId: 64, longestPollAddress: 500 } as const;

/** Why the Transaction Engine's acknowledgement cannot be kept, or null when it can. */
export function acknowledgementRefusalOf(correlationId: string, pollAddress: string): string | null {
	const { longestCorrelationId, longestPollAddress } = cisSubmissionLimits;
	const isCorrelationKept = correlationId.length > 0 && correlationId.length <= longestCorrelationId;
	if (!isCorrelationKept) return `HMRC's Transaction Engine gave a correlation id that is not 1 to ${longestCorrelationId} characters.`;
	if (pollAddress.length > longestPollAddress) return `HMRC's Transaction Engine gave an address to ask again at longer than ${longestPollAddress} characters.`;
	return null;
}

/** Where the sending stands, in words for the page and the connector. */
export function cisSubmissionWordsOf(submission: CisReturnSubmission | null): string {
	if (submission === null) return 'Not sent to HMRC from YBT.';
	const { standing, correlationId, hmrcAnswer, isTest } = submission;
	const service = isTest ? "HMRC's test service" : 'HMRC';
	const answer = hmrcAnswer === '' ? '' : ` HMRC said: ${hmrcAnswer}`;
	const standingWords: Record<CisSubmissionStanding, string> = {
		waiting: `Sent to ${service}, waiting for its answer (correlation id ${correlationId}).`,
		accepted: `Accepted by ${service} (correlation id ${correlationId}).`,
		refused: `Refused by ${service} (correlation id ${correlationId}).`
	};
	return `${standingWords[standing]}${answer}`;
}
