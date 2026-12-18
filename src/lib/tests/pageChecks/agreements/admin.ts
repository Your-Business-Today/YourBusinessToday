import { madeUpPhoneLines, phoneLinesHolding } from '../madeUp/madeUpPhoneLines';
import { adminHolding, madeUpWaysBackIn } from '../madeUp/madeUpWaysBackIn';
import type { PageAgreement } from './pageAgreement';

const address = '/admin';

export const adminAgreement: PageAgreement = {
	route: '/admin',
	agreed:
		'The administrator\'s page: links to the Stripe payments to check, client documents, the trust facts, the phone lines, the company mail and the DDB transcripts; the ways back in asked for by people who lost their second step, each waiting one with a way to confirm it and remove their second step, and the trail of those confirmed with who confirmed each and when; the build models; and every account with its badges and its controls.',
	visits: [
		{
			name: 'with a way back in waiting and one confirmed',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => adminHolding(madeUpWaysBackIn),
			mustShow: ['Admin', 'Ways back in', 'priya.nair@example.test, asked 13 Dec, 10:00', 'second step removed', 'by sam.carter@example.test'],
			mustOffer: ['Remove their second step', 'Client documents', 'Trust and security facts', 'Phone lines', 'Company mail', 'DDB transcripts'],
			rowsAreOnlyRead: 'The confirmed ways back in are the trail of who removed whose second step and when, kept to be read and never changed.'
		},
		{
			name: 'with nobody waiting for a way back in',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => adminHolding([]),
			mustShow: ['Admin', 'Ways back in', 'Nobody is waiting for a way back in.'],
			mustOffer: ['Client documents', 'Trust and security facts', 'Phone lines', 'Company mail', 'DDB transcripts']
		}
	]
};

const phoneLinesAddress = '/admin/phone-lines';

export const adminPhoneLinesAgreement: PageAgreement = {
	route: '/admin/phone-lines',
	agreed:
		'Each client phone line YBT runs, with its number, company, the mailbox its calls go to, any team mailboxes, its greeting, how it rings the team before Ellie answers, the days it is closed, each able to be opened again, and who callers may be put through to and when, each one able to be taken off, with who rings first; the latest calls, the way each went and who answered; and the forms to change how a line rings, set up a line, add someone to put callers through to, close a line for some days and give a team its own mailbox.',
	visits: [
		{
			name: 'with one line and two people to put callers through to',
			address: phoneLinesAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => phoneLinesHolding(madeUpPhoneLines),
			mustShow: [
				'Phone lines',
				'2041, Harbour Lane Reception 2041',
				'+447700900141',
				'Harbour Lane Consulting',
				'hello@harbourlane.example',
				'Messages for accounts',
				'Office phone, +447700900150',
				'At any time, for an urgent call where the caller says what the problem is.',
				'Rings the team for 20 seconds, Monday to Friday 08:00 to 16:00',
				'Latest calls',
				'Missed, to Ellie',
				'24 Dec 2026 to 1 Jan 2027, Christmas shutdown'
			],
			mustOffer: ['Take Duty mobile off', 'Open on those days', 'Close the line on those days', 'Change how it rings the team', 'Set up the line', 'Add them to the line', "Set the team's mailbox", 'Admin'],
			rowsAreOnlyRead: 'The latest calls are the log of what happened to each call, kept to be read and never changed.'
		},
		{
			name: 'with no line held yet',
			address: phoneLinesAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => phoneLinesHolding([]),
			mustShow: ['Phone lines', 'No phone line is held yet. Set one up below.'],
			mustOffer: ['Set up the line', 'Admin']
		}
	]
};
