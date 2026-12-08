import type { LegalSection } from '$lib/data/legalDocument';
import { openFact } from './openFact';
import { trustFactKeys } from './trustFactKeys';
import { trustFactLine, type FactsInForce } from './trustFactLine';

function whereDataLivesSection(facts: FactsInForce): LegalSection {
	return {
		heading: 'Where your data lives',
		paragraphs: [
			'Your portal runs in a Microsoft Azure subscription held by YBT for your business alone, with its own database, storage and credentials, in the UK or European regions your order form names. No sign-in spans two clients.',
			'What you keep on yourbusiness.today itself, such as your Books, your Business Brain, your Boardroom and your workflow map, is held in London by Supabase and served by Vercel, kept apart from every other client by checks on every record.'
		],
		listItems: [
			'Encryption: everything is encrypted on the way (TLS 1.2 or higher) and where it is kept, backups included.',
			'Backups for portals: automatic, copied to a second Azure region, kept 35 days for point-in-time restore, with weekly backups kept 12 weeks and monthly backups 12 months.',
			'Backups for yourbusiness.today: the database is backed up every day.',
			`Restore tests: at least every six months, each one recorded. ${trustFactLine(facts, trustFactKeys.lastRestoreTest, 'the date the last restore test was run, for the portals and for yourbusiness.today')}`
		]
	};
}

const accessSection: LegalSection = {
	heading: 'Who can get in',
	paragraphs: ['Access is the least each person needs, given to named people only.'],
	listItems: [
		'Roles: each person sees only what their role and their projects allow, whichever way they come in.',
		'Client logins: a client’s people see their own business’s records and nothing else.',
		'Leavers: access is removed on the day someone stops working on your system.',
		`Two-step sign-in: every administrative and privileged account uses it. ${openFact('whether it is on for client logins to the portals and to yourbusiness.today')}`,
		'YBT staff: we see a client’s work only on projects we are on, and every change we make is recorded with our name.'
	]
};

export function trustWhereDataLivesSections(facts: FactsInForce): LegalSection[] {
	return [whereDataLivesSection(facts), accessSection];
}
