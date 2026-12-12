/** The lengths, ranges and choices of the staff register (migration 0353), stated once for the service and the form. */
export const staffLimits = {
	fullName: 200,
	jobTitle: 120,
	emergencyContactName: 120,
	emergencyContactRelationship: 120,
	emergencyContactPhone: 40,
	documentTitle: 200,
	filename: 255,
	mimeType: 255,
	fewestWorkingDays: 0.5,
	mostWorkingDays: 7,
	workingDaysStep: 0.5,
	mostHoursPerWeek: 168,
	hoursStep: 0.1,
	largestDocumentBytes: 26214400
} as const;

export const engagementChoices = ['employee', 'worker', 'contractor', 'apprentice', 'office_holder'] as const;

export type Engagement = (typeof engagementChoices)[number];

export const engagementLabels: Record<Engagement, string> = {
	employee: 'Employee',
	worker: 'Worker',
	contractor: 'Self-employed contractor',
	apprentice: 'Apprentice',
	office_holder: 'Director (office holder)'
};

export const staffDocumentKinds = ['contract', 'right_to_work', 'p45', 'p60', 'fit_note', 'other'] as const;

export type StaffDocumentKind = (typeof staffDocumentKinds)[number];

export const staffDocumentKindLabels: Record<StaffDocumentKind, string> = {
	contract: 'Contract',
	right_to_work: 'Right to work',
	p45: 'P45',
	p60: 'P60',
	fit_note: 'Fit note',
	other: 'Other'
};

export const staffDocumentTypes = [
	'application/pdf',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	'text/plain',
	'image/png',
	'image/jpeg',
	'image/webp',
	'image/heic'
] as const;
