import { engagementChoices, staffDocumentKinds, staffLimits as limits } from './staffRules';

/** Why a person's record is refused, each naming its field and the limit its column holds. */
export const staffDetailRefusals = {
	fullName: `fullName is required, at most ${limits.fullName} characters.`,
	jobTitle: `jobTitle is at most ${limits.jobTitle} characters.`,
	engagement: `engagement must be one of ${engagementChoices.join(', ')}.`,
	lineManagerId: 'lineManagerId is the id of someone on the register, as list_staff gives it.',
	workingDaysPerWeek: `workingDaysPerWeek is from ${limits.fewestWorkingDays} to ${limits.mostWorkingDays}, in half days.`,
	hoursPerWeek: `hoursPerWeek is from 0 to ${limits.mostHoursPerWeek}, to one decimal place.`,
	emergencyContactName: `emergencyContactName is at most ${limits.emergencyContactName} characters.`,
	emergencyContactRelationship: `emergencyContactRelationship is at most ${limits.emergencyContactRelationship} characters.`,
	emergencyContactPhone: `emergencyContactPhone is at most ${limits.emergencyContactPhone} characters.`,
	leavingBeforeStart: 'leavingDate cannot be before startDate.',
	tooFewWeekdays: 'workingWeekdays must name at least as many days as workingDaysPerWeek.'
} as const;

/** Why a person's record cannot be kept as asked, once its fields fit. */
export const staffRecordRefusals = {
	notADirector: 'Only a sitting director of the organisation keeps its staff register. A YBT administrator names directors.',
	noSuchPerson: 'Nobody on the register you can read has that id. Call list_staff for the people you can read.',
	managerNotOnRegister: 'lineManagerId must be someone else on this organisation’s register.',
	loginNotOnOrganisation: 'accountId must be someone on the organisation itself. Call read_organisation for its people.',
	loginAlreadyOnRegister: 'That login is already on the register. Change their record instead of adding them again.'
} as const;

/** Why a person's document is refused. */
export const staffDocumentRefusals = {
	kind: `kind must be one of ${staffDocumentKinds.join(', ')}.`,
	title: `title is required, at most ${limits.documentTitle} characters.`,
	filename: `filename is required, at most ${limits.filename} characters.`,
	mimeType: 'mimeType must be a PDF, a Word document, plain text or a picture.',
	tooLarge: 'A staff document is at most 25 MB.',
	noSuchDocument: 'That document is not on this person’s record.'
} as const;
