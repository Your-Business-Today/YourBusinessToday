export type ReminderEmailWording = {
	subject: (title: string, dueOn: string) => string;
	opening: string;
	line: (title: string, dueOn: string) => string;
	guidance: string;
	stopping: (accountLink: string) => string;
};

export type AccountWording = {
	heading: string;
	lead: string;
	signedOutLead: string;
	signInOrCreate: string;
	signedInAs: (email: string) => string;
	saveHeading: string;
	notSavedYet: string;
	saveNow: string;
	savedOn: (savedOn: string) => string;
	savesAsYouGo: string;
	remindersHeading: string;
	remindersLead: string;
	remindersConsent: string;
	remindersOn: string;
	remindersOff: string;
	turnRemindersOn: string;
	turnRemindersOff: string;
	remindersNeedSave: string;
	email: ReminderEmailWording;
};
