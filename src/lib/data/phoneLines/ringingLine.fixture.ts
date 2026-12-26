import type { PhoneLine, PutThroughPerson } from './phoneLine';

export const officePhone: PutThroughPerson = { id: 'p1', name: 'Office phone', number: '+447700900150', whenToUse: 'Office', isRungFirst: true, accountEmail: null, callHours: null };
export const dutyMobile: PutThroughPerson = { id: 'p2', name: 'Duty mobile', number: '+447700900151', whenToUse: 'Urgent', isRungFirst: false, accountEmail: null, callHours: null };

/** A made-up line that rings the office phone first for 20 seconds, Monday to Friday 08:00 to 16:00. */
export const ringingLine: PhoneLine = {
	id: 'line',
	lineCode: '2041',
	number: '+447700900141',
	name: 'Harbour Lane Reception 2041',
	organisationId: 'company',
	companyName: 'Harbour Lane Consulting',
	mailbox: 'hello@harbourlane.example',
	greeting: 'Hello.',
	putThroughPeople: [officePhone, dutyMobile],
	teamMailboxes: [],
	closures: [],
	greetingKnownOnAgent: null,
	receptionist: null,
	ringing: {
		ringSeconds: 20,
		opensAt: '08:00',
		closesAt: '16:00',
		missedCallGreeting: 'Sorry the team could not get to the phone.',
		voiceAgentNumberId: 'number',
		voiceAgentAssistantId: 'assistant',
		isCallOutLine: false,
		clientConfirmation: 'off',
		reviewLink: null
	}
};
