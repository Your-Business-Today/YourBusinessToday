import { describeSiteCookie, siteCookies } from './siteCookies';
import type { LegalSection } from '$lib/data/legalDocument';

export const privacyCookieSections: LegalSection[] = [
	{
		heading: 'Cookies',
		paragraphs: [
			'These are the only cookies the site sets. Each one either keeps you signed in or remembers a choice you made on the site. None is used for advertising or to follow you around the web, and no one else sets cookies through our site, which is why no banner asks you to accept them.',
			'A visitor who never signs in gets none of them, unless they choose a light or dark look for the site.'
		],
		namedItems: siteCookies.map(describeSiteCookie)
	},
	{
		heading: 'What stays in your browser',
		paragraphs: [
			'A few pages also keep a choice in your browser’s own storage rather than in a cookie, such as which rows you opened or the figures you typed into the take-home pay calculator. It stays on your device, and you can clear it from your browser’s settings. The one exception is Trade Ready: once you sign in and choose to save your checklist to your account, it is kept with your account too, so it follows you to another device.'
		]
	}
];
