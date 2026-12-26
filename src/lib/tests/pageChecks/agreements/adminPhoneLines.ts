import { madeUpPhoneLines, phoneLinesHolding } from '../madeUp/madeUpPhoneLines';
import type { PageAgreement } from './pageAgreement';

const phoneLinesAddress = '/admin/phone-lines';

export const adminPhoneLinesAgreement: PageAgreement = {
	route: '/admin/phone-lines',
	agreed:
		'Each client phone line YBT runs, with its number, company, the mailbox its calls go to, any team mailboxes, its greeting, how it rings the team before Ellie answers, the days it is closed, each able to be opened again, and who callers may be put through to and when, each one able to be taken off, with who rings first, the hours a receptionist may ring them in and the address their messages go to; on a line not held on Vapi, its AI receptionist, with the chatbot whose pages it answers from, the project callers\' requests are raised on, a press to set it up or change either and one to stop it; the greeting Ellie was last known to hold on Vapi, with a press to ask for the line\'s greeting to be pushed to her and one to read her live greeting; the pushes to Ellie, a waiting one able to be approved and pushed or declined, and how each settled one went; the latest calls, the way each went and who answered; and the forms to change how a line rings, set up a line, add someone to put callers through to, close a line for some days and give a team its own mailbox.',
	visits: [
		{
			name: 'with one line Ellie answers and one a receptionist answers',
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
				'Missed',
				'24 Dec 2026 to 1 Jan 2027, Christmas shutdown',
				"Ellie's greeting on Vapi",
				'2042, Harbour Lane Bookings 2042',
				'Answers from the pages Front desk may read, while the company holds receptionist minutes. Requests callers make are raised on Harbour Lane support.',
				'The receptionist may ring them Monday to Friday 09:00 to 17:00',
				'Messages go to dan@harbourlane.example',
				'Pushes to Ellie',
				'Waiting for approval',
				'Refused: Ellie was changed outside YBT'
			],
			mustOffer: ['Ask to push the greeting to Ellie', "Read Ellie's live greeting", 'Have the receptionist answer', 'Stop the receptionist', 'Approve and push', 'Decline', 'Take Duty mobile off', 'Open on those days', 'Close the line on those days', 'Change how it rings the team', 'Set up the line', 'Add them to the line', "Set the team's mailbox", 'Admin'],
			rowsAreOnlyRead: 'The latest calls are the log of what happened to each call, and a settled push is the record of what was sent to Ellie, both kept to be read and never changed.'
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
