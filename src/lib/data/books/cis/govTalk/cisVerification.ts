import { formatBritishDate } from '$lib/data/britishDate';
import type { CisReturnSubmission } from './cisReturnSubmission';
import { subcontractorKindLabels, type SubcontractorKind } from './subcontractorIdentity';

/** A subcontractor sent to HMRC to verify, as books_cis_verifications keeps it (migration 0502): who, and where the sending stands. */
export type CisVerification = Omit<CisReturnSubmission, 'taxMonth'> & {
	supplierId: string;
	subcontractorKind: SubcontractorKind;
	uniqueTaxpayerReference: string;
};

/** Where the latest verification stands, in words for the page and the connector. */
export function cisVerificationWordsOf(verification: CisVerification | null): string {
	if (verification === null) return 'Not verified with HMRC from YBT.';
	const { standing, correlationId, hmrcAnswer, isTest, subcontractorKind, uniqueTaxpayerReference, sentAt } = verification;
	const service = isTest ? "HMRC's test service" : 'HMRC';
	const who = `${subcontractorKindLabels[subcontractorKind]}, UTR ${uniqueTaxpayerReference}, sent ${formatBritishDate(sentAt.slice(0, 10))}`;
	const answer = hmrcAnswer === '' ? '' : ` HMRC said: ${hmrcAnswer}`;
	const standingWords = {
		waiting: `Sent to ${service} to verify (${who}), waiting for its answer (correlation id ${correlationId}).`,
		accepted: `Verified by ${service} (${who}); the CIS status it gave is kept above.`,
		refused: `Refused by ${service} (${who}).`
	};
	return `${standingWords[standing]}${answer}`;
}
