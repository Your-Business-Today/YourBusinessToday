/** How much of an office task YBT takes on: all of it, all but a person's approval, or none. */
export const automationLevels = {
	doneBySystem: 'Done by the system',
	approvedByPerson: 'Approved by a person',
	doneByPerson: 'Still done by a person'
} as const;

export type AutomationLevel = keyof typeof automationLevels;

/** One of the office tasks the pre-onboarding answers give hours for, and how far YBT automates it. */
export type OfficeTask = { hoursKey: string; level: AutomationLevel };

/** The six tasks of question 2, each marked as YBT would run it once automated. */
export const officeTasks: OfficeTask[] = [
	{ hoursKey: 'bookingHours', level: 'doneBySystem' },
	{ hoursKey: 'quotingHours', level: 'approvedByPerson' },
	{ hoursKey: 'invoicingHours', level: 'approvedByPerson' },
	{ hoursKey: 'paperworkHours', level: 'approvedByPerson' },
	{ hoursKey: 'customerUpdateHours', level: 'doneBySystem' },
	{ hoursKey: 'copyingHours', level: 'doneBySystem' }
];

/** The work no office system takes on, shown so the screen never claims the whole business is automated. */
export const workKeptByPeople = 'The work itself, out on jobs or with customers';

/** The software spends of question 4 that YBT's platform replaces; accounts and anything else are kept. */
export const replacedSubscriptionKeys = ['jobManagementSpend', 'customerRecordsSpend', 'schedulingSpend', 'formsSpend'] as const;
