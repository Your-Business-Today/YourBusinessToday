import { isMoment } from '$lib/data/moments';
import { isOnOrganisation, type OrganisationVisitor } from '$lib/data/organisationAccess';

/** A transcript is the caller's personal data: only the people on the line's company read its calls, not YBT staff as such. */
export function readsCompanyCalls(visitor: OrganisationVisitor, organisationId: string): boolean {
	return isOnOrganisation(visitor.organisationMemberships, visitor.accountId, organisationId);
}

export const notOnTheCompany = "Only the people on a line's company read its calls, because a transcript is the caller's personal data.";

/** Whether a page's starting point is a moment, as the last call on the page before it gives one. */
export function isCallLogMoment(value: string): boolean {
	return isMoment(value);
}
