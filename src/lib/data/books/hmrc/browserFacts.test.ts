import { describe, expect, it } from 'vitest';
import { validateBrowserFacts } from './browserFacts';
import { madeUpBrowser } from './hmrcFacts.fixture';

describe("the browser's facts the VAT page sends for HMRC", () => {
	it('takes facts a real browser gives', () => {
		expect(validateBrowserFacts(madeUpBrowser)).toEqual(madeUpBrowser);
	});

	it.each([
		['no facts at all', null, 'browser is missing'],
		['a made-up device id', { ...madeUpBrowser, deviceId: 'my-laptop' }, 'browser.deviceId'],
		['an empty user agent', { ...madeUpBrowser, userAgent: '' }, 'browser.userAgent'],
		['a time zone by name', { ...madeUpBrowser, timezone: 'Europe/London' }, 'browser.timezone'],
		['a do not track word', { ...madeUpBrowser, isDoNotTrackOn: 'no' }, 'browser.isDoNotTrackOn'],
		['a scaling factor of nothing', { ...madeUpBrowser, scalingFactor: 0 }, 'browser.scalingFactor'],
		['a window of half a pixel', { ...madeUpBrowser, windowWidth: 0.5 }, 'browser.windowWidth'],
		['a colour depth beyond any screen', { ...madeUpBrowser, colourDepth: 65 }, 'browser.colourDepth']
	])('refuses %s by name', (_case, given, named) => {
		expect(validateBrowserFacts(given)).toContain(named);
	});
});
