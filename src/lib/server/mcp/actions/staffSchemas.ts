import { textField } from '../actionTypes';
import { engagementChoices, staffDocumentKinds, staffLimits as limits } from '$lib/data/staff/staffRules';

const numberField = (description: string) => ({ type: 'number', description });

export const staffOrganisationField = textField(
	'The organisation whose register this is, as list_organisations gives it; Staff must be switched on for it'
);

export const staffMemberField = textField('The person on the register, as list_staff gives their id');

/** Every field a person's record holds, as the connector takes it; the same limits the site's form and the columns hold. */
export const staffDetailProperties = {
	fullName: textField(`Their full name, at most ${limits.fullName} characters`),
	jobTitle: textField(`Their role, at most ${limits.jobTitle} characters`),
	engagement: textField(`How they are engaged: one of ${engagementChoices.join(', ')}`),
	startDate: textField('The day they started, as 2026-11-30'),
	leavingDate: textField('The day they left or leave, as 2026-11-30; leave out while they still work here'),
	lineManagerId: textField('Their line manager, as the id list_staff gives them; leave out for nobody'),
	workingDaysPerWeek: numberField(`Days they work a week, from ${limits.fewestWorkingDays} to ${limits.mostWorkingDays} in half days`),
	workingWeekdays: {
		type: 'array',
		items: { type: 'integer', minimum: 1, maximum: 7 },
		description: 'The days of the week they work, Monday 1 to Sunday 7, such as [1, 2, 3, 4, 5]; leave out for Monday to Friday'
	},
	hoursPerWeek: numberField(`Hours they work a week, from 0 to ${limits.mostHoursPerWeek}, to one decimal place`),
	emergencyContactName: textField(`Who to call in an emergency, at most ${limits.emergencyContactName} characters`),
	emergencyContactRelationship: textField(`How that person is related to them, at most ${limits.emergencyContactRelationship} characters`),
	emergencyContactPhone: textField(`That person's phone number, at most ${limits.emergencyContactPhone} characters`),
	rightToWorkCheckedOn: textField('The day their right to work in the UK was checked, as 2026-11-30'),
	rightToWorkExpiresOn: textField('The day their right to work runs out, as 2026-11-30; leave out when it does not')
};

export const requiredStaffDetails = ['fullName', 'engagement', 'startDate', 'workingDaysPerWeek', 'hoursPerWeek'];

export const staffDocumentProperties = {
	kind: textField(`What the document is: one of ${staffDocumentKinds.join(', ')}`),
	title: textField(`What to call it, at most ${limits.documentTitle} characters`),
	filename: textField(`The file's name, at most ${limits.filename} characters`),
	mimeType: textField('The file type: a PDF, a Word document, plain text or a picture'),
	byteCount: numberField('The size of the file in bytes, at most 25 MB')
};
