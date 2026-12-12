import type { BrowserContext, Page, Route } from 'playwright';
import { faultsSeen } from '$lib/tests/pageChecks/faults/faultsSeen';
import { signedInCookieFor } from '$lib/tests/pageChecks/standIn/madeUpViewer';
import type { AgreedVisit } from '$lib/tests/pageChecks/agreements/pageAgreement';
import type { PageAsSeen } from '$lib/tests/pageChecks/seen/pageAsSeen';
import type { Screen } from './screens';
import { drawInTheSitesTypefaces } from './siteTypefaces';
import type { SiteUnderCheck } from './siteUnderCheck';

/** One look at a page: on which screen, what is wrong with it, where its screenshot is, and what it asked for that nobody made up. */
export type PageLook = { screen: Screen; faults: string[]; screenshotPath: string; notMadeUp: string[] };

export type LookSettings = { site: SiteUnderCheck; readingScript: string; visit: AgreedVisit; screen: Screen; screenshotPath: string };

const firstFailingStatus = 400;

export async function lookAtPage(settings: LookSettings): Promise<PageLook> {
	const { site, visit, screen, screenshotPath } = settings;
	const { standIn } = site;
	standIn.show(visit.madeUp());
	const context = await contextFor(settings);
	const page = await context.newPage();
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(`The page raised an error: ${error.message}`));
	const faults = [...(await faultsOnOpening(page, settings)), ...errors];
	await page.screenshot({ path: screenshotPath, fullPage: true, animations: 'disabled' });
	await context.close();
	return { screen, faults, screenshotPath, notMadeUp: standIn.askedForAndNotMadeUp() };
}

async function contextFor({ site, visit, screen }: LookSettings): Promise<BrowserContext> {
	const { browser, address, standIn } = site;
	const context = await browser.newContext({ viewport: screen, reducedMotion: 'reduce', locale: 'en-GB', timezoneId: 'Europe/London' });
	await context.route((requested) => !isOnThisMachine(requested, [address, standIn.address]), answerNothing);
	await drawInTheSitesTypefaces(context);
	if (!visit.isSignedIn) return context;
	const { hostname } = new URL(address);
	await context.addCookies([{ ...signedInCookieFor(standIn.address), domain: hostname, path: '/' }]);
	return context;
}

function isOnThisMachine(requested: URL, addresses: string[]): boolean {
	return requested.protocol === 'data:' || addresses.some((address) => requested.origin === new URL(address).origin);
}

/** Nothing leaves the machine: a request for anywhere else is answered empty. */
function answerNothing(route: Route): Promise<void> {
	return route.fulfill({ status: 204, body: '' });
}

/** Runs in the browser: words are measured only once the page's own fonts have drawn them. */
async function fontsAreDrawn(): Promise<void> {
	const { fonts } = document;
	await fonts.ready;
}

async function faultsOnOpening(page: Page, { site, visit, readingScript }: LookSettings): Promise<string[]> {
	const response = await page.goto(`${site.address}${visit.address}`, { waitUntil: 'networkidle' });
	const status = response?.status() ?? 0;
	if (status >= firstFailingStatus) return [`The page answered ${status} and showed no page.`];
	const arrivedAt = new URL(page.url());
	if (`${arrivedAt.pathname}${arrivedAt.search}` !== visit.address) return [`The visit was sent on to ${arrivedAt.pathname}, so the page was never seen.`];
	await page.evaluate(fontsAreDrawn);
	const seen = (await page.evaluate(readingScript)) as PageAsSeen;
	return faultsSeen(seen, visit);
}
