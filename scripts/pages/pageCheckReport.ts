import { basename } from 'node:path';
import type { AgreedVisit, PageAgreement } from '$lib/tests/pageChecks/agreements/pageAgreement';
import type { PageLook } from './visitPage';

/** One agreed visit as it was seen on every screen. */
export type VisitSeen = { agreement: PageAgreement; visit: AgreedVisit; looks: PageLook[] };

/** Everything one run of the page check found: each visit as seen, the pages the work changes, and what is wrong beyond any one look. */
export type PageCheckFindings = { visitsSeen: VisitSeen[]; changedRoutes: string[]; faultsBeyondThePages: string[] };

/** Where the screenshots are, as the report names them: whoever publishes the report puts their real address in its place. */
export const screenshotsPlace = 'SCREENSHOTS/';

const widthShownByScreen: Record<string, number> = { desktop: 560, phone: 180 };
const widthShownOtherwise = 300;

export function countFaults({ visitsSeen, faultsBeyondThePages }: PageCheckFindings): number {
	const faultsOnPages = visitsSeen.flatMap(({ looks }) => looks.flatMap(({ faults }) => faults));
	return faultsOnPages.length + faultsBeyondThePages.length;
}

/** The report as Markdown: the verdict first, then the pages this work changes with their screenshots open, then the rest folded away. */
export function pageCheckReport(findings: PageCheckFindings): string {
	const { visitsSeen, changedRoutes, faultsBeyondThePages } = findings;
	const changed = visitsSeen.filter(({ agreement }) => changedRoutes.includes(agreement.route));
	const unchanged = visitsSeen.filter(({ agreement }) => !changedRoutes.includes(agreement.route));
	const sections = [
		'## Pages as a person sees them',
		verdictOf(findings),
		...faultsBeyondThePages.map((fault) => `- ❌ ${fault}`),
		...changed.map(visitSection),
		unchanged.length === 0 ? '' : foldedAway(unchanged)
	];
	return `${sections.filter((section) => section !== '').join('\n\n')}\n`;
}

function verdictOf(findings: PageCheckFindings): string {
	const faultCount = countFaults(findings);
	const { visitsSeen } = findings;
	const lookCount = visitsSeen.flatMap(({ looks }) => looks).length;
	const looked = `${lookCount} looks at ${visitsSeen.length} agreed visits, each on a desktop and a phone, on made-up data.`;
	return faultCount === 0 ? `✅ Every agreed page stands. ${looked}` : `❌ ${faultCount} faults a person would see. ${looked}`;
}

function foldedAway(visitsSeen: VisitSeen[]): string {
	const summary = `<summary>The ${visitsSeen.length} agreed visits to pages this work does not change</summary>`;
	return ['<details>', summary, ...visitsSeen.map(visitSection), '</details>'].join('\n\n');
}

function visitSection({ agreement, visit, looks }: VisitSeen): string {
	const heading = `### \`${agreement.route}\` ${visit.name}`;
	const faults = looks.flatMap(({ screen, faults: seenOnScreen }) => seenOnScreen.map((fault) => `- ❌ On a ${screen.name}: ${fault}`));
	const parts = [heading, `Agreed: ${agreement.agreed}`, ...faults, answeredEmpty(looks), looks.map(pictureOf).join(' ')];
	return parts.filter((part) => part !== '').join('\n\n');
}

/** What the page asked the stand-in for that the visit's made-up data does not hold: it was answered empty, which may not be what was meant. */
function answeredEmpty(looks: PageLook[]): string {
	const notMadeUp = [...new Set(looks.flatMap((look) => look.notMadeUp))];
	return notMadeUp.length === 0 ? '' : `Asked for and not made up, so answered empty: ${notMadeUp.join(', ')}.`;
}

function pictureOf({ screen, screenshotPath }: PageLook): string {
	const widthShown = widthShownByScreen[screen.name] ?? widthShownOtherwise;
	return `<img src="${screenshotsPlace}${basename(screenshotPath)}" alt="On a ${screen.name}" width="${widthShown}">`;
}
