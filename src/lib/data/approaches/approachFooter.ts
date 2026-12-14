import { companyDetails } from '$lib/data/companyDetails';

const privacyAddress = `${companyDetails.websiteUrl}/privacy`;
const unnamedFirm = 'your business';

/** What stands in for the firm's own stop link wherever the email is shown before it leaves, so nobody stops it by reading it. */
export const stopLinkPlaceholder = '[the firm’s own stop link]';

/** The page a firm opens to stop approach emails, named by the approach's own token so no one else's can be stopped. */
export function optOutAddress(optOutToken: string): string {
	return `${companyDetails.websiteUrl}/approach/stop/${optOutToken}`;
}

/** Where a mail client stops approach emails in one click, without the firm opening a page (RFC 8058). */
export function oneClickOptOutAddress(optOutToken: string): string {
	return `${optOutAddress(optOutToken)}/one-click`;
}

/**
 * The lines every approach email ends with, the same on the Pipeline as in the email that leaves: where we read the
 * firm's details and where to object (UK GDPR article 14), who we are (company law) and the way to stop (PECR).
 */
export function approachFooterOf(firmName: string, stopAddress: string): string {
	const firm = firmName === '' ? unnamedFirm : firmName;
	const whyThisEmail = `Why this email: we read ${firm}’s details on its own website and at Companies House, and we hold this business email address and what those public pages say. How we use them, and your right to object: ${privacyAddress}`;
	const whoWeAre = `${companyDetails.legalName}, registered in ${companyDetails.registeredIn}, number ${companyDetails.registrationNumber}, ${companyDetails.registeredAddress}.`;
	const stopLine = `Not for you? Stop emails from us here and we will not write again: ${stopAddress}`;
	return [whyThisEmail, whoWeAre, stopLine].join('\n');
}
