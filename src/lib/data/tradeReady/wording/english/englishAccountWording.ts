import type { AccountWording } from '../accountWordingType';

export const englishAccountWording: AccountWording = {
	heading: 'Save to a free account',
	lead: 'Trade Ready works without signing up. With a free Your Business Today account your checklist, statements and answers come back on any phone or computer you sign in on, and you can ask for a reminder the day before a date is due.',
	signedOutLead: 'Create a free account with your email, or sign in if you have one. You come straight back here.',
	signInOrCreate: 'Sign in or create a free account',
	signedInAs: (email) => `Signed in as ${email}`,
	saveHeading: 'Your saved checklist',
	notSavedYet: 'Nothing is saved to your account yet. Until you save it, what you type stays on this phone only.',
	saveNow: 'Save my checklist to my account',
	savedOn: (savedOn) => `Saved to your account, last saved ${savedOn}.`,
	savesAsYouGo: 'From now on, changes save to your account as you go on any Trade Ready page.',
	remindersHeading: 'Email reminders',
	remindersLead: 'We email you the day before your CIS statement is due each month and before each tax date that applies to you. Nothing else.',
	remindersConsent: 'Email me a reminder the day before my CIS statement and tax dates. I can turn this off at any time.',
	remindersOn: 'Reminders are on.',
	remindersOff: 'Reminders are off. We will not email you.',
	turnRemindersOn: 'Yes, email me reminders',
	turnRemindersOff: 'Turn reminders off',
	remindersNeedSave: 'Save your checklist first, so we know which dates apply to you.',
	email: {
		subject: (title, dueOn) => `Reminder: ${title} on ${dueOn}`,
		opening: 'This is your Trade Ready reminder. Tomorrow:',
		line: (title, dueOn) => `${title}: ${dueOn}`,
		guidance: 'Trade Ready gives general guidance, not tax advice, and does not file anything with HMRC.',
		stopping: (accountLink) => `You asked for these reminders. To stop them, turn them off here: ${accountLink}`
	}
};
