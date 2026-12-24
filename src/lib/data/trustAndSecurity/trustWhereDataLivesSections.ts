import { portalHosting, siteHosting } from '$lib/data/legal/hostingStatement';
import type { LegalSection } from '$lib/data/legalDocument';
import { suppliersOutsideTheUk } from './suppliersOutsideTheUk';
import { trustFactKeys } from './trustFactKeys';
import { trustFactLine, type FactsInForce } from './trustFactLine';

function restoreTestLine(facts: FactsInForce): string {
	const lastRestoreTest = facts.get(trustFactKeys.lastRestoreTest);
	if (lastRestoreTest === undefined) return 'Restore tests: none is on record.';
	return `Restore tests: ${trustFactLine(facts, trustFactKeys.lastRestoreTest, 'the date the last restore test was run')}`;
}

function whereDataLivesSection(facts: FactsInForce): LegalSection {
	return {
		heading: 'Where your data lives',
		paragraphs: [
			`${portalHosting} Each portal has its own database, storage and credentials. No sign-in spans two clients.`,
			`${siteHosting} What you keep there, such as your Books, your Business Brain, your Boardroom and your workflow map, is kept apart from every other client by checks on every record. ${suppliersOutsideTheUk}`
		],
		listItems: [
			'Encryption: everything is encrypted on the way (TLS 1.2 or higher) and where it is kept, backups included. Each portal database has Azure’s transparent data encryption on, with keys Microsoft manages.',
			'Backups for portals: automatic and geo-redundant, copied to a second region, kept 35 days for point-in-time restore, with weekly copies kept 12 weeks and monthly copies 12 months.',
			'Backups for yourbusiness.today: the database is backed up every day.',
			restoreTestLine(facts)
		]
	};
}

const accessSection: LegalSection = {
	heading: 'Who can get in',
	paragraphs: ['Access is the least each person needs, given to named people only.'],
	listItems: [
		'Roles: each person sees only what their role and their projects allow, whichever way they come in.',
		'Client logins: a client’s people see their own business’s records and nothing else.',
		'Leavers: when a manager removes someone, their access ends at once, on yourbusiness.today and on the portals. On yourbusiness.today the other managers are told.',
		'Two-step sign-in on yourbusiness.today: everyone must add an authenticator app or a code emailed to them before they reach anything, and from then a password alone opens nothing.',
		'Two-step sign-in on the client portals: not yet.',
		'YBT staff: we see a client’s work only on projects we are on, and every change we make is recorded with our name.'
	]
};

export function trustWhereDataLivesSections(facts: FactsInForce): LegalSection[] {
	return [whereDataLivesSection(facts), accessSection];
}
