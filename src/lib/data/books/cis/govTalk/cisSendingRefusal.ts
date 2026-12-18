import type { CisReturn, CisReturnLine } from '../cisReturn';
import { unmatchedRate, type CisReturnDeclarations } from './cis300Body';
import { CisSubmissionStanding, type CisReturnSubmission } from './cisReturnSubmission';

const longestTradingName = 56;

/** Why the return cannot be sent to HMRC as it stands, or null when it can: every check made before HMRC is called. */
export function cisSendingRefusalOf(cisReturn: CisReturn, declarations: CisReturnDeclarations, sentBefore: CisReturnSubmission | null): string | null {
	const { contractor, lines, isNil, filed } = cisReturn;
	if (filed !== null) return 'This return is already marked filed: HMRC is never sent a month twice.';
	if (sentBefore !== null && sentBefore.standing !== CisSubmissionStanding.refused) return 'This return has already been sent to HMRC; ask HMRC for its answer instead.';
	const { employerReference, accountsOfficeReference, uniqueTaxpayerReference } = contractor;
	const isContractorKnown = employerReference !== '' && accountsOfficeReference !== '' && uniqueTaxpayerReference !== '';
	if (!isContractorKnown) return "HMRC needs the contractor's PAYE reference, Accounts Office reference and UTR: set them on the CIS page first.";
	if (!declarations.isInformationCorrect) return 'HMRC takes a return only once the person sending it declares the information is correct.';
	if (isNil) return null;
	const { isEmploymentStatusConsidered, isEveryoneVerified } = declarations;
	if (!isEmploymentStatusConsidered || !isEveryoneVerified) return 'A return with payments on it declares that employment status was considered and every subcontractor verified.';
	return lines.map(lineRefusalOf).find((refusal) => refusal !== null) ?? null;
}

function lineRefusalOf(line: CisReturnLine): string | null {
	const { name, registration } = line;
	if (name.length > longestTradingName) return `HMRC takes a subcontractor's name of at most ${longestTradingName} characters; ${name} is longer.`;
	if (registration === null) return `${name} has not been verified with HMRC: record their registration on the subcontractor register first.`;
	const { deductionStatus, verificationNumber } = registration;
	if (deductionStatus === unmatchedRate && verificationNumber === '') return `${name} is paid at the unmatched rate, which HMRC needs the verification number for.`;
	return null;
}
