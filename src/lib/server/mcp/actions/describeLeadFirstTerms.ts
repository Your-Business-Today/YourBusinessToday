import { describeFirstTermsStanding, firstTermsStandingOf, isFirstTermsShown } from '$lib/data/leadFirstTerms/firstTermsStanding';
import type { Client } from '$lib/server/clients/clientRecord';
import type { FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';

/** The company's first terms as read_client gives them, or null for a signed client that never had any. */
export function describeLeadFirstTerms(client: Client, links: FirstTermsLink[] | null): string | null {
	if (!isFirstTermsShown(client.stage, links)) return null;
	return `First terms: ${describeFirstTermsStanding(firstTermsStandingOf(links))}`;
}
