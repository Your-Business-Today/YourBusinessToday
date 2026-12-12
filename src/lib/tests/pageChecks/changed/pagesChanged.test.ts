import { describe, expect, it } from 'vitest';
import { changedWithNoAgreement, pagesChangedBy } from './pagesChanged';
import { pagesOfTheSite, type SitePage } from './pagesOfTheSite';

const widget = 'src/lib/components/site/Button.svelte';
const registerPage = 'src/lib/components/salesRegisters/SalesRegisterPage.svelte';

function page(route: string, ...files: string[]): SitePage {
	return { route, files: new Set([`src/routes${route}/+page.svelte`, widget, ...files]) };
}

const pages = [
	page('/leads', registerPage, 'src/lib/components/clients/AddLeadForm.svelte'),
	page('/clients', registerPage),
	page('/about'),
	page('/contact')
];

describe('the pages a piece of work changes', () => {
	it('are the pages that draw a changed file, when few enough draw it for it to be theirs', () => {
		expect(pagesChangedBy([registerPage], pages)).toEqual(['/leads', '/clients']);
		expect(pagesChangedBy(['src/routes/about/+page.svelte', 'README.md'], pages)).toEqual(['/about']);
	});

	it('are none for a file the whole site draws', () => {
		expect(pagesChangedBy([widget], pages)).toEqual([]);
	});

	it('are refused when nothing was agreed about them', () => {
		expect(changedWithNoAgreement(['/leads', '/about'], ['/leads'])).toHaveLength(1);
		expect(changedWithNoAgreement(['/leads'], ['/leads'])).toEqual([]);
	});

	it('are read from the site itself: the leads page draws its own form and the register both registers share', () => {
		const leads = pagesOfTheSite().find(({ route }) => route === '/leads');
		expect(leads?.files.has('src/lib/components/clients/AddLeadForm.svelte')).toBe(true);
		expect(leads?.files.has(registerPage)).toBe(true);
		expect(leads?.files.has('src/routes/leads/+page.server.ts')).toBe(true);
	});
});
