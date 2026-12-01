import { parsePublicUrl } from '$lib/server/clients/parsePublicUrl';
import { readResponseWithin } from '$lib/server/web/readResponseWithin';

/** What answered at a site's home page, or that nothing did. */
export type HomePage = { isAnswered: false } | { isAnswered: true; url: URL; isHttps: boolean; elapsedMilliseconds: number; html: string };

const visitTimeoutMilliseconds = 10_000;
const largestPageBytes = 3_000_000;
const visitHeaders = { 'user-agent': 'Mozilla/5.0 (compatible; YourBusinessTodayWebsiteCheck/1.0)' };
const secureProtocol = 'https:';
const notAnswered: HomePage = { isAnswered: false };

/** The site's home page, tried over HTTPS first and then plain HTTP. */
export async function visitHomePage(website: string): Promise<HomePage> {
	const address = website.includes('://') ? website : `https://${website}`;
	const url = parsePublicUrl(address);
	if (url === null) return notAnswered;
	const overHttps = await visit(new URL(url.href.replace(/^http:/, 'https:')));
	if (overHttps.isAnswered) return overHttps;
	return visit(new URL(url.href.replace(/^https:/, 'http:')));
}

async function visit(url: URL): Promise<HomePage> {
	const startedAt = Date.now();
	const signal = AbortSignal.timeout(visitTimeoutMilliseconds);
	const response = await fetch(url, { headers: visitHeaders, redirect: 'follow', signal }).catch(() => null);
	if (response === null || !response.ok) return notAnswered;
	const bytes = await readResponseWithin(response, largestPageBytes).catch(() => null);
	if (bytes === null) return notAnswered;
	const html = new TextDecoder().decode(bytes);
	const answeredUrl = new URL(response.url || url.href);
	const isHttps = answeredUrl.protocol === secureProtocol;
	return { isAnswered: true, url: answeredUrl, isHttps, elapsedMilliseconds: Date.now() - startedAt, html };
}
