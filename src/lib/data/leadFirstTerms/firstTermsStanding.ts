import { formatUkDayAndTime } from '$lib/data/britishDate';
import { isOnLeadsRegister } from '$lib/data/salesRegisters';
import type { ClientStage } from '$lib/data/clientLifecycle';
import { currentFirstTermsVersion, firstTermsAddressOf } from './firstTermsVersion';
import { acceptedVersionOf, latestAccepted, linkInForce, type AcceptedVersion, type FirstTermsLink } from './firstTermsLink';

export const firstTermsStandingKinds = { notKeptYet: 'notKeptYet', noLink: 'noLink', waiting: 'waiting', accepted: 'accepted' } as const;

const kinds = firstTermsStandingKinds;

/** Where a lead's first terms stand, as the lead's page and read_client both say it. */
export type FirstTermsStanding =
	| { kind: typeof kinds.notKeptYet }
	| { kind: typeof kinds.noLink; earlier: AcceptedVersion | null }
	| { kind: typeof kinds.waiting; link: FirstTermsLink; address: string }
	| { kind: typeof kinds.accepted; accepted: AcceptedVersion };

/** First terms are shown for a company that has not signed, or for one that accepted them before it signed. */
export function isFirstTermsShown(stage: ClientStage, links: FirstTermsLink[] | null): boolean {
	const hasLinks = links !== null && links.length > 0;
	return isOnLeadsRegister(stage) || hasLinks;
}

export function firstTermsStandingOf(links: FirstTermsLink[] | null): FirstTermsStanding {
	if (links === null) return { kind: kinds.notKeptYet };
	const inForce = linkInForce(links);
	if (inForce === null) return { kind: kinds.noLink, earlier: latestAccepted(links) };
	const accepted = acceptedVersionOf(inForce);
	if (accepted === null) return { kind: kinds.waiting, link: inForce, address: firstTermsAddressOf(inForce.token) };
	return { kind: kinds.accepted, accepted };
}

/** The standing in one sentence. */
export function describeFirstTermsStanding(standing: FirstTermsStanding): string {
	if (standing.kind === kinds.notKeptYet) return 'First terms are not kept yet: the migration that keeps them has not run.';
	if (standing.kind === kinds.noLink) return describeNoLink(standing.earlier);
	if (standing.kind === kinds.waiting) return describeWaiting(standing.link, standing.address);
	return describeAccepted(standing.accepted);
}

function describeNoLink(earlier: AcceptedVersion | null): string {
	const notMade = `No link to version ${currentFirstTermsVersion} of the first terms is made yet, so nothing of its systems can be read or filed.`;
	if (earlier === null) return notMade;
	return `${describeAccepted(earlier)} The wording has changed since. ${notMade}`;
}

function describeWaiting(link: FirstTermsLink, address: string): string {
	return `Link to version ${link.termsVersion} of the first terms made on ${formatUkDayAndTime(link.madeAt)}, waiting for the lead to accept: ${address}`;
}

function describeAccepted({ termsVersion, acceptance }: AcceptedVersion): string {
	const acceptedOn = formatUkDayAndTime(acceptance.acceptedAt);
	return `Version ${termsVersion} of the first terms accepted by ${acceptance.acceptedName}, ${acceptance.acceptedRole}, on ${acceptedOn}.`;
}
