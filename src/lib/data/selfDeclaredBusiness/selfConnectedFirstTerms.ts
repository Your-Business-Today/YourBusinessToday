import { firstTermsSections } from '$lib/data/leadFirstTerms/firstTermsSections';
import type { LegalSection } from '$lib/data/legalDocument';

/**
 * The version of the first terms a business that connects by itself accepts, published on 19 December 2026: the
 * lead's version 1.2 with points 1, 2 and 6 worded for a business nobody at YBT has spoken to. A change is a new version.
 */
export const selfConnectedFirstTermsVersion = '1.2-self';

export const selfConnectedFirstTermsPublishedOn = '19 December 2026';

const rewordedSections: Record<string, LegalSection> = {
	'What this is for': {
		heading: 'What this is for',
		paragraphs: [
			'You connected your own Claude to see your own business in Your Business Today before you talk to anyone. We read how your business runs to build your Business Brain, its domain and your workflow map, which you see in your YBT login. We use what we read for that and nothing else.'
		]
	},
	'What we read': {
		heading: 'What we read',
		paragraphs: [
			'Only what you give us: read-only access through your own Claude and the connectors you choose (such as Xero or Microsoft 365), or files you send us. We never write to, change, send from or delete anything in your systems. You can disconnect at any time.',
			'You told us which company you run, and we have not checked it. By accepting you confirm that you may act for it. Until someone at YBT links your login to that company, your login reaches only its Business Brain, domain and workflow map, within limits on how many pages and files it keeps and how large a file may be.'
		]
	},
	'If you do not go ahead': {
		heading: 'If you stop',
		paragraphs: [
			'Tell us you want to stop and we delete everything we read and built from it, and what we kept about you before you accepted, within 30 days and send you a certificate of deletion. Copies in routine backups go when they expire, and these terms cover them until then.'
		]
	}
};

/** The first terms of a business that connects by itself, in the lead's order with three points reworded. */
export const selfConnectedFirstTermsSections: LegalSection[] = firstTermsSections.map(
	(section) => rewordedSections[section.heading] ?? section
);
