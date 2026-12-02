export const govUkOrigin = 'https://www.gov.uk';

/** The kinds of gov.uk page Business News gathers, as the Search API's content purpose supergroups name them. */
export const gatheredSupergroups = {
	news_and_communications: 'News',
	guidance_and_regulation: 'Guidance',
	policy_and_engagement: 'Policy or consultation'
} as const;

export type GatheredSupergroup = keyof typeof gatheredSupergroups;

/** A gov.uk organisation as the Search API names it. */
export type GovUkOrganisation = { slug: string; title: string };

/** One gov.uk page from the Search API: what it is called, where it lives, when it was published and who it is from. */
export type GovUkDocument = {
	title: string;
	description: string;
	link: string;
	publishedOn: string;
	kind: string;
	organisations: GovUkOrganisation[];
	topicSlugs: string[];
};

type SearchResult = Record<string, unknown>;

/** The results of one Search API answer, or none when it holds none. */
export function resultsIn(body: unknown): SearchResult[] {
	const results = (body as { results?: unknown } | null)?.results;
	return Array.isArray(results) ? (results as SearchResult[]) : [];
}

/** The page a result names, or null when it lacks a title, a link or a publishing date. */
export function parseGovUkDocument(result: SearchResult): GovUkDocument | null {
	const title = textOf(result.title);
	const path = textOf(result.link);
	const publishedOn = textOf(result.public_timestamp).slice(0, 10);
	if (title === '' || path === '' || publishedOn === '') return null;
	return {
		title,
		description: textOf(result.description),
		link: new URL(path, govUkOrigin).toString(),
		publishedOn,
		kind: kindOf(textOf(result.content_purpose_supergroup)),
		organisations: listOf(result.organisations).map(organisationOf).filter((organisation) => organisation.slug !== ''),
		topicSlugs: listOf(result.topical_events).map(slugOf).filter((slug) => slug !== '')
	};
}

function kindOf(supergroup: string): string {
	return gatheredSupergroups[supergroup as GatheredSupergroup] ?? 'Page';
}

function organisationOf(entry: unknown): GovUkOrganisation {
	const named = (entry ?? {}) as Record<string, unknown>;
	return { slug: slugOf(entry), title: textOf(named.title) };
}

/** The Search API gives a linked thing either as its slug or as an object carrying one. */
function slugOf(entry: unknown): string {
	if (typeof entry === 'string') return entry;
	return textOf((entry as Record<string, unknown> | null)?.slug);
}

function listOf(value: unknown): unknown[] {
	return Array.isArray(value) ? value : [];
}

function textOf(value: unknown): string {
	return typeof value === 'string' ? value.trim() : '';
}
