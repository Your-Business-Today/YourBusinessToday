import { isChoiceOf } from '$lib/data/choiceOf';
import { isUuid } from '$lib/data/isUuid';
import { checkNamedFields, checkOptionalWords, checkRequiredWords, type FieldCheck } from '$lib/data/fieldChecks';
import { checkNumberOnSteps, checkOptionalDate, checkRequiredDate } from '$lib/data/dateAndNumberChecks';
import { engagementChoices, staffLimits as limits } from './staffRules';
import { staffDetailRefusals as refusals } from './staffRefusals';
import { checkWorkingWeekdays } from './leave/workingWeekdays';
import { staffDetailFields, type StaffDetailField, type StaffDetails } from './staffDetails';

const workingDays = {
	lowest: limits.fewestWorkingDays,
	highest: limits.mostWorkingDays,
	step: limits.workingDaysStep
};
const hours = {
	lowest: 0,
	highest: limits.mostHoursPerWeek,
	step: limits.hoursStep
};

function checkEngagement(value: unknown): FieldCheck<string> {
	const engagement = typeof value === 'string' ? value.trim() : '';
	if (!isChoiceOf(engagementChoices, engagement)) return { refusal: refusals.engagement };
	return { value: engagement };
}

function checkLineManager(value: unknown): FieldCheck<string | null> {
	const isLeftOut = value === undefined || value === null || value === '';
	if (isLeftOut) return { value: null };
	if (typeof value !== 'string' || !isUuid(value)) return { refusal: refusals.lineManagerId };
	return { value };
}

const checks: Record<StaffDetailField, (value: unknown) => FieldCheck<unknown>> = {
	fullName: (value) => checkRequiredWords(value, limits.fullName, refusals.fullName),
	jobTitle: (value) => checkOptionalWords(value, limits.jobTitle, refusals.jobTitle),
	engagement: checkEngagement,
	startDate: (value) => checkRequiredDate(value, 'startDate'),
	leavingDate: (value) => checkOptionalDate(value, 'leavingDate'),
	lineManagerId: checkLineManager,
	workingDaysPerWeek: (value) => checkNumberOnSteps(value, workingDays, refusals.workingDaysPerWeek),
	workingWeekdays: checkWorkingWeekdays,
	hoursPerWeek: (value) => checkNumberOnSteps(value, hours, refusals.hoursPerWeek),
	emergencyContactName: (value) => checkOptionalWords(value, limits.emergencyContactName, refusals.emergencyContactName),
	emergencyContactRelationship: (value) => checkOptionalWords(value, limits.emergencyContactRelationship, refusals.emergencyContactRelationship),
	emergencyContactPhone: (value) => checkOptionalWords(value, limits.emergencyContactPhone, refusals.emergencyContactPhone),
	rightToWorkCheckedOn: (value) => checkOptionalDate(value, 'rightToWorkCheckedOn'),
	rightToWorkExpiresOn: (value) => checkOptionalDate(value, 'rightToWorkExpiresOn')
};

/** A person's record as given, every field against its column, or a refusal naming the field; nothing is repaired. */
export function validateStaffDetails(input: Record<string, unknown>): StaffDetails | string {
	const checked = checkNamedFields(input, [...staffDetailFields], checks);
	if (typeof checked === 'string') return checked;
	const details = checked as StaffDetails;
	const isLeavingBeforeStart = details.leavingDate !== null && details.leavingDate < details.startDate;
	if (isLeavingBeforeStart) return refusals.leavingBeforeStart;
	const { workingWeekdays, workingDaysPerWeek } = details;
	const hasTooFewWeekdays = workingWeekdays.length < Math.ceil(workingDaysPerWeek);
	if (hasTooFewWeekdays) return refusals.tooFewWeekdays;
	return details;
}
