import { readDomainPageFacts } from '$lib/data/businessBrainDomainFacts';
import type { DomainPage } from '$lib/data/organisationDomain';
import type { DomainPageKind } from '$lib/data/businessBrainDomain';

/** A filed page of the domain, titled and summed up from its slug, under the parent given. */
export function page(slug: string, kind: DomainPageKind, parentPageId: string | null, facts: Record<string, unknown> = {}): DomainPage {
	return { pageId: slug, parentPageId, kind, slug, title: `The ${slug}`, summary: `About ${slug}`, facts: readDomainPageFacts(facts) };
}
