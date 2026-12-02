import type { WebsiteReason } from './websiteReasons';

/** What one visit to a site's home page found, before it is judged. */
export type WebsiteVisit = {
	isHttps: boolean;
	elapsedMilliseconds: number;
	html: string;
	brokenLinkCount: number;
	yearNow: number;
};

const slowMilliseconds = 3000;
const yearsBeforeOutOfDate = 2;
const layoutTableCount = 3;

const parkedPatterns = [/domain (?:name )?(?:is|may be) for sale/i, /this domain is parked/i, /sedoparking|parkingcrew|bodis\.com|dan\.com\/buy/i, /buy this domain/i];
const oldBuilderPatterns = [/frontpage/i, /dreamweaver/i, /iweb/i, /microsoft word/i, /homestead/i, /web\.com sitebuilder/i];
const copyrightYearPattern = /(?:©|&copy;|copyright)\s*(?:\d{4}\s*[-–]\s*)?(\d{4})/gi;

export function isParkedPage(html: string): boolean {
	return parkedPatterns.some((pattern) => pattern.test(html));
}

export function findWebsiteReasons(visit: WebsiteVisit): WebsiteReason[] {
	const { html } = visit;
	const generator = generatorOf(html);
	const findings: [WebsiteReason, boolean][] = [
		['noHttps', !visit.isHttps],
		['notMobileFriendly', !/<meta[^>]+name=["']?viewport/i.test(html)],
		['slow', visit.elapsedMilliseconds > slowMilliseconds],
		['oldCopyright', isCopyrightOld(html, visit.yearNow)],
		['oldBuilder', oldBuilderPatterns.some((pattern) => pattern.test(generator))],
		['flash', /\.swf\b|shockwave-flash/i.test(html)],
		['tableLayout', isTableLayout(html)],
		['noContactRoute', !/href=["']?(?:tel:|mailto:)|<form\b/i.test(html)],
		['brokenLinks', visit.brokenLinkCount > 0],
		['noTitle', !/<title[^>]*>\s*[^<\s]/i.test(html)],
		['noDescription', !/<meta[^>]+name=["']?description["']?[^>]+content=["']?\s*[^"'\s>]/i.test(html)]
	];
	return findings.filter(([, isFound]) => isFound).map(([reason]) => reason);
}

function generatorOf(html: string): string {
	const generator = /<meta[^>]+name=["']?generator["']?[^>]+content=["']([^"']*)/i.exec(html);
	return generator?.[1] ?? '';
}

function isCopyrightOld(html: string, yearNow: number): boolean {
	const years = [...html.matchAll(copyrightYearPattern)].map((match) => Number(match[1]));
	if (years.length === 0) return false;
	return yearNow - Math.max(...years) >= yearsBeforeOutOfDate;
}

function isTableLayout(html: string): boolean {
	const tableCount = (html.match(/<table\b/gi) ?? []).length;
	const hasModernLayout = /<(?:header|nav|main|section)\b|display:\s*(?:flex|grid)/i.test(html);
	return tableCount >= layoutTableCount && !hasModernLayout;
}
