import { gatheredSupergroups, govUkOrigin, parseGovUkDocument, resultsIn, type GovUkDocument } from './govUkDocumentRecord';

const searchPath = '/api/search.json';
const pageSize = 500;
const mostPages = 8;
const fetchTimeoutMilliseconds = 30_000;
const millisecondsPerDay = 86_400_000;
const askedFields = ['title', 'description', 'link', 'public_timestamp', 'content_purpose_supergroup', 'organisations', 'topical_events'];

/** Every gov.uk news, guidance and policy or consultation page published on the day, page by page. */
export async function listGovUkDocuments(publishedOn: string): Promise<GovUkDocument[]> {
	const documents: GovUkDocument[] = [];
	for (let page = 0; page < mostPages; page += 1) {
		const results = resultsIn(await requestGovUkSearch(searchUrl(publishedOn, page)));
		const parsed = results.flatMap((result) => {
			const document = parseGovUkDocument(result);
			return document === null ? [] : [document];
		});
		documents.push(...parsed.filter((document) => document.publishedOn === publishedOn));
		if (results.length < pageSize) return documents;
	}
	return documents;
}

/** The day's window runs to the start of the next day, and the pages are kept to the day by their own date. */
function searchUrl(publishedOn: string, page: number): URL {
	const url = new URL(searchPath, govUkOrigin);
	url.searchParams.set('filter_public_timestamp', `from:${publishedOn},to:${dayAfter(publishedOn)}`);
	for (const supergroup of Object.keys(gatheredSupergroups)) url.searchParams.append('filter_content_purpose_supergroup[]', supergroup);
	for (const field of askedFields) url.searchParams.append('fields[]', field);
	url.searchParams.set('order', 'public_timestamp');
	url.searchParams.set('count', String(pageSize));
	url.searchParams.set('start', String(page * pageSize));
	return url;
}

async function requestGovUkSearch(url: URL): Promise<unknown> {
	const response = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(fetchTimeoutMilliseconds) });
	if (!response.ok) throw new Error(`The gov.uk Search API answered with status ${response.status}`);
	return response.json();
}

function dayAfter(day: string): string {
	return new Date(new Date(day).getTime() + millisecondsPerDay).toISOString().slice(0, 10);
}
