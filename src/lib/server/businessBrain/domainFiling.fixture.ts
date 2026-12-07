import { readDomainPageFacts } from '$lib/data/businessBrainDomainFacts';
import type { DomainFilingGiven, DomainPageWriteGiven } from '$lib/data/businessBrainDomainRules';
import type { DomainPage } from '$lib/data/organisationDomain';
import type { DomainPageKind } from '$lib/data/businessBrainDomain';

/** A page already filed in the domain, at the top, named by its slug. */
export function filed(slug: string, kind: DomainPageKind, facts: Record<string, unknown> = {}): DomainPage {
	return { pageId: `page-${slug}`, parentPageId: null, kind, slug, title: slug, summary: '', facts: readDomainPageFacts(facts) };
}

/** A filing of the pages given, from the handbook, with no context added and nothing retired. */
export function filing(pages: DomainPageWriteGiven[]): DomainFilingGiven {
	return { source: { title: 'Handbook' } as DomainFilingGiven['source'], contexts: [], pages, retires: [] };
}
