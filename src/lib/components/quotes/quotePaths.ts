import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
import type { Crumb } from '$lib/components/workspace/projectCrumbs';

type Named = { id: string; name: string };

/** Where a quote's pages sit: the organisation, its Quotes, and the company when the page is one company's. */
export function quoteCrumbsFor(organisation: Named, company: Named | null = null): Crumb[] {
	const quotesHref = quotesPathOf(organisation.id);
	const quotes = { label: 'Quotes', href: quotesHref };
	const companyCrumbs = company === null ? [] : [{ label: company.name, href: quotePathOf(organisation.id, company.id) }];
	return [...organisationCrumbsFor(organisation), quotes, ...companyCrumbs];
}

/** The organisation's Quotes page. */
export function quotesPathOf(organisationId: string): string {
	return `/organisations/${organisationId}/sales/quotes`;
}

/** Where a company's quote lives under the organisation's Sales. */
export function quotePathOf(organisationId: string, clientId: string): string {
	return `${quotesPathOf(organisationId)}/${clientId}`;
}
