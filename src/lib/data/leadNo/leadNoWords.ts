import { formatBritishDate } from '$lib/data/britishDate';
import { leadNoDays, leadNoRoutes, type LeadNoRoute } from './leadNoRules';
import type { CertificateSent, LeadDataDeletion } from './leadDataDeletion';
import { leadNoStandingKinds, type LeadNo, type LeadNoStanding } from './leadNoStanding';

const kinds = leadNoStandingKinds;

const howEachNoCame: Record<LeadNoRoute, (decidedOn: string) => string> = {
	[leadNoRoutes.quoteDeclined]: (decidedOn) => `declined its quote on ${decidedOn}`,
	[leadNoRoutes.toldUsNo]: (decidedOn) => `told us No on ${decidedOn}`,
	[leadNoRoutes.noChoiceIn60Days]: (decidedOn) =>
		`had not chosen within ${leadNoDays.toChooseAfterRoadmap} days of first seeing its roadmap, which counted as a No on ${decidedOn}`,
	[leadNoRoutes.firstTermsNeverAccepted]: (decidedOn) =>
		`never accepted the first terms, and ${leadNoDays.toAcceptFirstTerms} days had passed since its organisation opened on ${decidedOn}`
};

/** How the lead came to its No, in words that finish "The lead ...". */
export function describeHowNoCame(leadNo: LeadNo): string {
	return howEachNoCame[leadNo.route](formatBritishDate(leadNo.decidedOn));
}

/** The standing in one or two sentences, for the lead's page and read_lead_deletion. */
export function describeLeadNoStanding(standing: LeadNoStanding): string {
	if (standing.kind === kinds.wentAhead) return 'The company went ahead: it accepted its quote or signed as a client, so nothing is due for deletion.';
	if (standing.kind === kinds.deleted) return describeDeleted(standing.deletion);
	if (standing.kind === kinds.choosing) return describeChoosing(standing.countsAsNoOn);
	return describeDue(standing.leadNo, standing.isOverdue);
}

function describeChoosing(countsAsNoOn: string | null): string {
	if (countsAsNoOn === null) return 'The lead has not said No, and no clock is running: it has not seen its roadmap or opened an organisation.';
	return `The lead has not said No. With no choice it counts as a No on ${formatBritishDate(countsAsNoOn)}.`;
}

function describeDue(leadNo: LeadNo, isOverdue: boolean): string {
	const deleteBy = formatBritishDate(leadNo.deleteBy);
	const lateness = isOverdue ? ` It was due by ${deleteBy} and is late.` : ` It is due by ${deleteBy}.`;
	return `The lead ${describeHowNoCame(leadNo)}, so what we read and built is due for deletion.${lateness} Read the certificate, then press Delete.`;
}

function describeDeleted({ deletedAt, certificateSent }: LeadDataDeletion): string {
	const deleted = `What the lead gave us and what we built from it was deleted on ${formatBritishDate(deletedAt)}.`;
	return `${deleted} ${describeCertificateSent(certificateSent)}`;
}

/** Where the certificate went, as the first terms promise it is sent, or that a person must still send it. */
export function describeCertificateSent(certificateSent: CertificateSent | null): string {
	if (certificateSent === null) return 'The certificate is on record but was not emailed: no contact of the lead had an email, or the email failed, so send it to them by hand.';
	return `The certificate is on record and was emailed to ${certificateSent.to} on ${formatBritishDate(certificateSent.at)}.`;
}
