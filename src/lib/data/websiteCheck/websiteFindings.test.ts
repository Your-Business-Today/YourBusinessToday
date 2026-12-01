import { describe, expect, it } from 'vitest';
import { findWebsiteReasons, isParkedPage } from './websiteFindings';
import { isWeakScore, scoreWebsite } from './websiteReasons';

const modernPage = `<html><head><title>Wilson Electric</title>
<meta name="viewport" content="width=device-width"><meta name="description" content="Electricians in Battersea">
</head><body><header><a href="tel:02070000000">Call us</a></header><footer>© 2026 Wilson</footer></body></html>`;

const datedPage = `<html><head><meta name="generator" content="Microsoft FrontPage 4.0"></head>
<body><table><tr><td><table></table><table></table></td></tr></table><p>Copyright 2019</p></body></html>`;

const visitOf = (html: string, isHttps = true) => ({ isHttps, elapsedMilliseconds: 800, html, brokenLinkCount: 0, yearNow: 2026 });

describe('findWebsiteReasons', () => {
	it('finds nothing wrong with a modern, secure, mobile-friendly page with a contact route', () => {
		expect(findWebsiteReasons(visitOf(modernPage))).toEqual([]);
	});

	it('finds every way an old table-laid page with no HTTPS falls short', () => {
		const reasons = findWebsiteReasons(visitOf(datedPage, false));
		expect(reasons).toEqual(['noHttps', 'notMobileFriendly', 'oldCopyright', 'oldBuilder', 'tableLayout', 'noContactRoute', 'noTitle', 'noDescription']);
		expect(isWeakScore(scoreWebsite(reasons))).toBe(true);
	});

	it('takes a range of years at its latest year', () => {
		const page = modernPage.replace('© 2026', '© 2015 - 2025');
		expect(findWebsiteReasons(visitOf(page))).toEqual([]);
	});

	it('counts a slow page and broken links', () => {
		const visit = { ...visitOf(modernPage), elapsedMilliseconds: 4500, brokenLinkCount: 2 };
		expect(findWebsiteReasons(visit)).toEqual(['slow', 'brokenLinks']);
	});
});

describe('scoreWebsite', () => {
	it('scores a site with no website, or one that is down, at nothing', () => {
		expect(scoreWebsite(['noWebsite'])).toBe(0);
		expect(scoreWebsite(['unreachable'])).toBe(0);
	});

	it('keeps a site with one small fault above the weak line', () => {
		expect(isWeakScore(scoreWebsite(['noDescription']))).toBe(false);
	});

	it('flags a site with no HTTPS that is not mobile friendly', () => {
		expect(isWeakScore(scoreWebsite(['noHttps', 'notMobileFriendly']))).toBe(true);
	});
});

describe('isParkedPage', () => {
	it('knows a domain that is for sale', () => {
		expect(isParkedPage('<h1>This domain is for sale</h1>')).toBe(true);
		expect(isParkedPage(modernPage)).toBe(false);
	});
});
