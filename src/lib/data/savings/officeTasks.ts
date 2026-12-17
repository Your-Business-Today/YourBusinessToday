import { otherArea, timeBackAreas } from '$lib/data/preOnboarding/tapCardChoices';

/** How much of an office task YBT takes on: all of it, all but a person's approval, or none. */
export const automationLevels = {
	doneBySystem: 'Done by the system',
	approvedByPerson: 'Approved by a person',
	doneByPerson: 'Still done by a person'
} as const;

export type AutomationLevel = keyof typeof automationLevels;

export type TimeBackArea = (typeof timeBackAreas)[number];

/** The areas of question 11 a lead may want time back from, each marked as YBT would run it once automated. */
export const officeTaskLevels: Record<TimeBackArea, AutomationLevel> = {
	Enquiries: 'doneBySystem',
	Quotes: 'approvedByPerson',
	'Booking and scheduling': 'doneBySystem',
	'Job sheets and reports': 'approvedByPerson',
	Invoicing: 'approvedByPerson',
	'Chasing payment': 'doneBySystem',
	'Certificates and compliance': 'approvedByPerson',
	'Staff and timesheets': 'approvedByPerson',
	[otherArea]: 'approvedByPerson'
};

/** The work no office system takes on, shown so the screen never claims the whole business is automated. */
export const workKeptByPeople = 'The work itself, out on jobs or with customers';
