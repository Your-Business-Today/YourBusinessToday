import { invoicesTabCookie } from '$lib/data/books/page/invoicesTab';
import { projectsTabCookie } from '$lib/data/projectsTab';
import { pickedOrganisationCookie, pickedProjectsCookie } from '$lib/data/sideBarPickCookies';
import { portalOrganisationCookie } from '$lib/portal/portalVisitor';
import { themeCookieName } from '$lib/theme/themeChoice';
import type { LegalNamedItem } from '$lib/data/legalDocument';

/** A cookie the site sets, as the privacy statement describes it. */
export type SiteCookie = {
	name: string;
	whatItDoes: string;
	howLongItLasts: string;
};

const aYear = 'a year';
const fourHundredDays = '400 days';
const signInCookie = 'sb-<project>-auth-token';

export const siteCookies: SiteCookie[] = [
	{
		name: signInCookie,
		whatItDoes: 'keeps you signed in, set by our sign-in service, Supabase; a long session is split across cookies ending .0, .1 and so on',
		howLongItLasts: `${fourHundredDays}, renewed while you use the site, and removed when you sign out`
	},
	{
		name: `${signInCookie}-code-verifier`,
		whatItDoes: 'checks that a sign-in with Google comes back to the browser that started it',
		howLongItLasts: 'removed as soon as the sign-in finishes'
	},
	{
		name: pickedOrganisationCookie,
		whatItDoes: 'remembers the organisation you picked last in the side bar',
		howLongItLasts: aYear
	},
	{
		name: pickedProjectsCookie,
		whatItDoes: 'remembers the project you picked last in each organisation',
		howLongItLasts: aYear
	},
	{
		name: portalOrganisationCookie,
		whatItDoes: 'remembers which of your organisations you are working in on the client portal',
		howLongItLasts: aYear
	},
	{
		name: projectsTabCookie,
		whatItDoes: 'remembers the tab you last had open on the projects page',
		howLongItLasts: aYear
	},
	{
		name: invoicesTabCookie,
		whatItDoes: 'remembers the tab you last had open on the invoices page of the books',
		howLongItLasts: aYear
	},
	{
		name: themeCookieName,
		whatItDoes: 'remembers whether you chose a light or a dark look for the site, or to follow your device',
		howLongItLasts: fourHundredDays
	}
];

/** A cookie as the privacy statement lists it: its name, then what it does and how long it lasts. */
export function describeSiteCookie(cookie: SiteCookie): LegalNamedItem {
	return { name: cookie.name, description: `${cookie.whatItDoes}. Lasts ${cookie.howLongItLasts}.` };
}
