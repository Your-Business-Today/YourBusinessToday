import { companyDetails } from '$lib/data/companyDetails';
import { currentFirstTermsVersion, firstTermsPublishedOn, makeFirstTermsLinkActionName } from '$lib/data/leadFirstTerms/firstTermsVersion';
import { isAcceptedInForce, latestAccepted, type FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';
import { companyPagePath, leadsRegister, registerOfStage } from '$lib/data/salesRegisters';
import type { ClientStage } from '$lib/data/clientLifecycle';

/** The company an organisation is linked to, as far as the first terms need it. */
export type HeldCompany = { id: string; name: string; stage: ClientStage };

/**
 * The one rule: a company on the Leads register that has not accepted the first terms in force has nothing of its
 * systems read or filed. A signed client, an organisation linked to no company, and any company before the migration
 * that keeps the links has run, are not held back. Answers null when nothing is held back, else the refusal.
 */
export function refusalForCompany(company: HeldCompany | null, links: FirstTermsLink[] | null): string | null {
	if (company === null || links === null) return null;
	const isLead = registerOfStage(company.stage) === leadsRegister;
	if (!isLead) return null;
	if (links.some(isAcceptedInForce)) return null;
	return firstTermsRefusal(company, latestAccepted(links));
}

function firstTermsRefusal(company: HeldCompany, earlier: FirstTermsLink | null): string {
	const leadPage = `${companyDetails.websiteUrl}${companyPagePath(company)}`;
	return [
		`${company.name} has not accepted Your Business Today's first terms, version ${currentFirstTermsVersion} of ${firstTermsPublishedOn}, so nothing of its systems can be read or filed yet.`,
		earlier === null ? null : `It accepted version ${earlier.termsVersion}, and the wording has changed since.`,
		`Make its link with ${makeFirstTermsLinkActionName} and clientId ${company.id}, or on its page at ${leadPage}, and send it to the lead.`,
		'The lead accepts on the link. Nobody can accept for them. Nothing was done.'
	]
		.filter((sentence) => sentence !== null)
		.join(' ');
}
