import { portalAddress } from '$lib/portal/portalAddress';
import { booksPathOf } from './booksPaths';

const finalisedSegment = 'finalised';

/** Every period the books have finalised, the latest first. */
export function finalisedPeriodsPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${finalisedSegment}`;
}

/** One finalised period and the statements it keeps. */
export function finalisedPeriodPathOf(organisationId: string, periodId: string): string {
	return `${finalisedPeriodsPathOf(organisationId)}/${periodId}`;
}

/** The same page as a full address, for a Claude to hand over. */
export function finalisedPeriodAddressOf(organisationId: string, periodId: string): string {
	return `${portalAddress.origin}${finalisedPeriodPathOf(organisationId, periodId)}`;
}
