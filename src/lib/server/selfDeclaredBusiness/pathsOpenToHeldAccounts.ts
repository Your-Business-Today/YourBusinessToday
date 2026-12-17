import { isPublicPage } from '$lib/data/publicPages';
import { openYourBusinessPath } from '$lib/data/selfDeclaredBusiness/openingRules';
import { termsAddresses } from '$lib/data/termsVersion';

/** The pages of its own business an account held to it reaches: its brain, domain and workflow map. */
const ownBusinessSections = ['business-brain', 'domain', 'workflow-map'];

const openPrefixes = ['/account', '/auth/', '/api/', '/oauth/', termsAddresses.accept];
const openPaths = new Set<string>([openYourBusinessPath, termsAddresses.terms]);

/** Where an account held to the business it opened for itself is sent when it asks for anything else. */
export function heldAccountHomeOf(organisationId: string): string {
	return `/organisations/${organisationId}/business-brain`;
}

/** Whether an account held to its own business may open this page: the public site, its account, the connector's doors, and its business's brain, domain and workflow map. */
export function isOpenToHeldAccount(pathname: string, organisationId: string): boolean {
	const isPublic = isPublicPage(pathname);
	if (isPublic || openPaths.has(pathname)) return true;
	const isUnderOpenPrefix = openPrefixes.some((prefix) => pathname.startsWith(prefix));
	if (isUnderOpenPrefix) return true;
	const businessPrefix = `/organisations/${organisationId}/`;
	return ownBusinessSections.some((section) => pathname.startsWith(`${businessPrefix}${section}`));
}
