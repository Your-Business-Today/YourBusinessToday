import { companyDetails } from '$lib/data/companyDetails';

export const securityTextPath = '/.well-known/security.txt';

const daysItStands = 180;

/**
 * Who to tell about a security fault, in the form researchers' tools read (RFC 9116). The form asks for a day it
 * expires less than a year off, so each reading is good for the next half year and the file never lapses.
 */
export function securityTextOn(readAt: Date): string {
	const expires = new Date(readAt);
	expires.setUTCDate(expires.getUTCDate() + daysItStands);
	const lines = [
		`Contact: mailto:${companyDetails.consultingEmail}`,
		`Expires: ${expires.toISOString()}`,
		'Preferred-Languages: en',
		`Canonical: ${companyDetails.websiteUrl}${securityTextPath}`
	];
	return `${lines.join('\n')}\n`;
}
