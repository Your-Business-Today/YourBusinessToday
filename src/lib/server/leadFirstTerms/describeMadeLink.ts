import { describeFirstTermsStanding, firstTermsStandingOf } from '$lib/data/leadFirstTerms/firstTermsStanding';
import type { MadeFirstTermsLink } from './makeFirstTermsLink';

/** What staff are told once a lead's link is made or given back, on the lead's page and through the connector alike. */
export function describeMadeLink({ companyName, link, isNew }: MadeFirstTermsLink): string {
	const opening = isNew ? `Made ${companyName}'s first terms link.` : `${companyName} already has a first terms link for this version.`;
	const standing = describeFirstTermsStanding(firstTermsStandingOf([link]));
	if (link.acceptance !== null) return `${opening} ${standing}`;
	return `${opening} ${standing} Nothing was sent: send the link to the lead yourself.`;
}
