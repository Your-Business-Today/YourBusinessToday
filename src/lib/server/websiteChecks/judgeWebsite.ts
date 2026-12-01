import { countBrokenLinks } from './countBrokenLinks';
import { findWebsiteReasons, isParkedPage } from '$lib/data/websiteCheck/websiteFindings';
import { isWeakScore, scoreWebsite, type WebsiteReason } from '$lib/data/websiteCheck/websiteReasons';
import { visitHomePage } from './visitWebsite';
import type { WebsiteCheck } from '$lib/data/websiteCheck/websiteCheck';

/** Visits the client's site and judges it; a client with no website, or one that does not answer, is weak at once. */
export async function judgeWebsite(clientId: string, website: string, now: Date): Promise<WebsiteCheck> {
	const reasons = await findReasons(website.trim(), now);
	const score = scoreWebsite(reasons);
	return { clientId, website: website.trim(), score, isWeak: isWeakScore(score), reasons, checkedAt: now.toISOString() };
}

async function findReasons(website: string, now: Date): Promise<WebsiteReason[]> {
	if (website === '') return ['noWebsite'];
	const page = await visitHomePage(website);
	if (!page.isAnswered) return ['unreachable'];
	if (isParkedPage(page.html)) return ['parked'];
	const brokenLinkCount = await countBrokenLinks(page.url, page.html);
	const isHttps = page.url.protocol === 'https:';
	const visit = { isHttps, elapsedMilliseconds: page.elapsedMilliseconds, html: page.html, brokenLinkCount, yearNow: now.getUTCFullYear() };
	return findWebsiteReasons(visit);
}
