import { companyDetails } from '$lib/data/companyDetails';

/**
 * The version of a lead's first terms in force, published on 19 December 2026. A change to the wording is a new version,
 * and a lead who accepted an older one accepts the new one before anything more of its systems is read.
 */
export const currentFirstTermsVersion = '1.2';

export const firstTermsPublishedOn = '19 December 2026';

export const firstTermsTitle = "Before we read your systems: Your Business Today's first terms";

/** Where a lead opens its first terms: the link staff send, which needs no sign-in. */
export const firstTermsPathPrefix = '/first-terms/';

/** The whole address of a lead's link, as staff copy it to send. */
export function firstTermsAddressOf(token: string): string {
	return `${companyDetails.websiteUrl}${firstTermsPathPrefix}${token}`;
}

/** The connector action that makes the link, named wherever a refusal or a reader is pointed to it. */
export const makeFirstTermsLinkActionName = 'make_lead_first_terms_link';

export const firstTermsVersionChanged = 'These terms have changed since this link was made. Ask us for a new link.';
