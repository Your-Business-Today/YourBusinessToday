import { companyDetails } from '$lib/data/companyDetails';

/** Where a received email goes, read from its recipients alone: the approach replies, the handles it was sent to, or neither. */
export type InboundRoute = { isApproachReply: boolean; handles: string[] };

function domainOf(address: string): string {
	return address.slice(address.lastIndexOf('@') + 1);
}

function handleOf(address: string): string {
	return address.slice(0, address.lastIndexOf('@'));
}

/**
 * Reads where an email belongs from the addresses it was sent to: reply.yourbusiness.today is an approach reply,
 * <handle>@mail.yourbusiness.today is that handle's company, and any other domain on the account is not ours.
 */
export function inboundRouteOf(recipients: string[]): InboundRoute {
	const isApproachReply = recipients.some((address) => domainOf(address) === companyDetails.repliesReceivedDomain);
	const companyAddresses = recipients.filter((address) => domainOf(address) === companyDetails.companyMailDomain);
	const handles = [...new Set(companyAddresses.map(handleOf))].filter((handle) => handle !== '');
	return { isApproachReply, handles };
}

/** Whether the email was sent to none of YBT's receiving domains, so it is another product's mail and left alone. */
export function isNotOurs(route: InboundRoute): boolean {
	const { isApproachReply, handles } = route;
	const hasNoHandles = handles.length === 0;
	return !isApproachReply && hasNoHandles;
}
