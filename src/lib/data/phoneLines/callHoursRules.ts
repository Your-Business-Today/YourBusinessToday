import type { CallHours } from './phoneLine';
import { phoneLineFields, phoneLinePatterns } from './phoneLineLimits';
import { phoneLineRefusals } from './phoneLineRefusals';
import { givenText, yesOrNoOf } from './phoneLineRules';

/** The hours someone takes calls from the receptionist, null when none are given, or the sentence saying what does not fit. */
export function validateCallHours(given: Record<string, string>): CallHours | null | string {
	const from = givenText(given, phoneLineFields.passedOnFrom);
	const until = givenText(given, phoneLineFields.passedOnUntil);
	const isEveryDay = yesOrNoOf(givenText(given, phoneLineFields.isPassedOnEveryDay));
	if (isEveryDay === null) return phoneLineRefusals.isPassedOnEveryDayNotYesOrNo;
	const areNoneGiven = from === '' && until === '' && !isEveryDay;
	if (areNoneGiven) return null;
	const areTimes = phoneLinePatterns.timeOfDay.test(from) && phoneLinePatterns.timeOfDay.test(until);
	if (!areTimes) return phoneLineRefusals.callHoursNotTimes;
	return from < until ? { from, until, isEveryDay } : phoneLineRefusals.callHoursEndBeforeTheyStart;
}
