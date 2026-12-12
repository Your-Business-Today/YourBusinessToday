import { isChoiceOf } from '$lib/data/choiceOf';
import { isUuid } from '$lib/data/isUuid';
import { checkNamedFields, checkOptionalWords, checkRequiredWords, isWholeNumberWithin, type FieldCheck } from '$lib/data/fieldChecks';
import { checkNumberOnSteps, checkRequiredDate } from '$lib/data/dateAndNumberChecks';
import { dayParts, leaveLimits as limits, wholeDays } from './leaveRules';
import { leaveFieldRefusals as refusals } from './leaveRefusals';
import { leaveSettingFields, type LeaveSettings } from './leaveSettings';
import { isWholeDays, type LeaveDays } from './leaveRequest';

const dayCount = (highest: number) => ({ lowest: 0, highest, step: limits.halfDay });
const truthWords = ['true', 'on'];
const falseWords = ['false', 'off', ''];

function checkWholeNumber(value: unknown, highest: number, refusal: string): FieldCheck<number> {
	const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
	if (!isWholeNumberWithin(number, 1, highest)) return { refusal };
	return { value: number };
}

function checkYesOrNo(value: unknown, refusal: string): FieldCheck<boolean> {
	if (typeof value === 'boolean') return { value };
	if (typeof value === 'string' && truthWords.includes(value)) return { value: true };
	if (typeof value === 'string' && falseWords.includes(value)) return { value: false };
	return { refusal };
}

const settingChecks: Record<keyof LeaveSettings, (value: unknown) => FieldCheck<unknown>> = {
	leaveYearStartMonth: (value) => checkWholeNumber(value, limits.monthsInYear, refusals.leaveYearStartMonth),
	leaveYearStartDay: (value) => checkWholeNumber(value, limits.lastStartDayOfMonth, refusals.leaveYearStartDay),
	fullTimeAllowanceDays: (value) => checkNumberOnSteps(value, dayCount(limits.mostAllowanceDays), refusals.fullTimeAllowanceDays),
	areBankHolidaysIncluded: (value) => checkYesOrNo(value, refusals.areBankHolidaysIncluded),
	mostDaysCarriedOver: (value) => checkNumberOnSteps(value, dayCount(limits.mostCarriedDays), refusals.mostDaysCarriedOver)
};

/** An organisation's holiday settings as given, every field against its column, or a refusal naming the field. */
export function validateLeaveSettings(input: Record<string, unknown>): LeaveSettings | string {
	const checked = checkNamedFields(input, [...leaveSettingFields], settingChecks);
	if (typeof checked === 'string') return checked;
	return checked as LeaveSettings;
}

/** A director's own allowance for a leave year, given with its reason. */
export type AllowanceGiven = { leaveYearStart: string; allowanceDays: number; reason: string };

export function validateAllowance(input: Record<string, unknown>): AllowanceGiven | string {
	const checked = checkNamedFields(input, ['leaveYearStart', 'allowanceDays', 'reason'], {
		leaveYearStart: (value) => checkRequiredDate(value, 'leaveYearStart'),
		allowanceDays: (value) => checkNumberOnSteps(value, dayCount(limits.mostAllowanceDays), refusals.allowanceDays),
		reason: (value) => checkRequiredWords(value, limits.reason, refusals.reason)
	});
	if (typeof checked === 'string') return checked;
	return checked as AllowanceGiven;
}

/** The days a new request asks for and its note. */
export type LeaveAsked = LeaveDays & { note: string };

function checkDayPart(value: unknown): FieldCheck<string> {
	const dayPart = value === undefined || value === '' ? wholeDays : value;
	if (typeof dayPart !== 'string' || !isChoiceOf(dayParts, dayPart)) return { refusal: refusals.dayPart };
	return { value: dayPart };
}

export function validateLeaveAsked(input: Record<string, unknown>): LeaveAsked | string {
	const checked = checkNamedFields(input, ['firstDay', 'lastDay', 'dayPart', 'note'], {
		firstDay: (value) => checkRequiredDate(value, 'firstDay'),
		lastDay: (value) => checkRequiredDate(value, 'lastDay'),
		dayPart: checkDayPart,
		note: (value) => checkOptionalWords(value, limits.note, refusals.note)
	});
	if (typeof checked === 'string') return checked;
	const asked = checked as LeaveAsked;
	if (asked.lastDay < asked.firstDay) return refusals.lastBeforeFirst;
	const isPartDayOverDays = !isWholeDays(asked) && asked.lastDay !== asked.firstDay;
	if (isPartDayOverDays) return refusals.partDayOverDays;
	return asked;
}

/** The request named and the reason given for what becomes of it. */
export type LeaveOutcomeGiven = { leaveRequestId: string; reason: string };

export function validateLeaveOutcome(input: Record<string, unknown>): LeaveOutcomeGiven | string {
	const leaveRequestId = input.leaveRequestId;
	if (typeof leaveRequestId !== 'string' || !isUuid(leaveRequestId)) return refusals.leaveRequestId;
	const reason = checkOptionalWords(input.reason, limits.reason, refusals.optionalReason);
	if ('refusal' in reason) return reason.refusal;
	return { leaveRequestId, reason: reason.value };
}

const approverDecisions = ['approved', 'refused'] as const;

/** What an approver decides of a waiting request. */
export type ApproverDecision = (typeof approverDecisions)[number];

export function validateApproverDecision(value: unknown): FieldCheck<ApproverDecision> {
	if (typeof value !== 'string' || !isChoiceOf(approverDecisions, value)) return { refusal: refusals.decision };
	return { value };
}
