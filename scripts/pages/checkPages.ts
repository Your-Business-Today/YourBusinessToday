import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { agreedPages } from '$lib/tests/pageChecks/agreements/agreedPages';
import { faultsInAgreement } from '$lib/tests/pageChecks/agreements/pageAgreement';
import { changedWithNoAgreement } from '$lib/tests/pageChecks/changed/pagesChanged';
import { routesChangedSince } from './changedRoutes';
import { countFaults, pageCheckReport, type PageCheckFindings, type VisitSeen } from './pageCheckReport';
import { bundleReadingScript } from './readingScript';
import { screens } from './screens';
import { noBrowserHere, openSiteUnderCheck, type SiteUnderCheck } from './siteUnderCheck';
import { lookAtPage, type PageLook } from './visitPage';

/**
 * Opens every agreed page in a browser, on a desktop and a phone, on made-up data, and says what a person would see
 * wrong with it. Given the commit the work started from, it also refuses a changed page nothing was agreed about.
 *
 *   node scripts/pages/check-pages.mjs [the commit the work started from]
 *
 * The report and the screenshots land in page-checks/, which git ignores.
 */
const outputFolder = 'page-checks';
const reportFile = 'report.md';
const failed = 1;
const cannotBeHadHere = 69;
const [baseCommit] = process.argv.slice(2);

async function seeEveryAgreedPage(site: SiteUnderCheck): Promise<VisitSeen[]> {
	const readingScript = await bundleReadingScript();
	const visitsSeen: VisitSeen[] = [];
	for (const agreement of agreedPages) {
		for (const visit of agreement.visits) {
			const looks: PageLook[] = [];
			for (const screen of screens) {
				const screenshotPath = join(outputFolder, `${fileNameOf(agreement.route, visit.name, screen.name)}.png`);
				looks.push(await lookAtPage({ site, readingScript, visit, screen, screenshotPath }));
			}
			visitsSeen.push({ agreement, visit, looks });
		}
	}
	return visitsSeen;
}

function fileNameOf(...parts: string[]): string {
	return parts.map((part) => part.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()).join('.');
}

async function findings(site: SiteUnderCheck): Promise<PageCheckFindings> {
	const changedRoutes = routesChangedSince(baseCommit);
	const agreedRoutes = agreedPages.map(({ route }) => route);
	const faultsBeyondThePages = [...agreedPages.flatMap(faultsInAgreement), ...changedWithNoAgreement(changedRoutes, agreedRoutes)];
	return { visitsSeen: await seeEveryAgreedPage(site), changedRoutes, faultsBeyondThePages };
}

await rm(outputFolder, { recursive: true, force: true });
await mkdir(outputFolder, { recursive: true });
const site = await openSiteUnderCheck().catch((error: unknown) => {
	if (error !== noBrowserHere) throw error;
	console.error('The page check needs Chromium, and this machine has none: npx playwright install chromium fetches it.');
	process.exit(cannotBeHadHere);
});
const found = await findings(site);
await site.close();
const report = pageCheckReport(found);
await writeFile(join(outputFolder, reportFile), report);
console.log(report.replace(/<img[^>]*>/g, '').replace(/\n{3,}/g, '\n\n'));
console.log(`The screenshots and the report are in ${outputFolder}/.`);
process.exit(countFaults(found) === 0 ? 0 : failed);
