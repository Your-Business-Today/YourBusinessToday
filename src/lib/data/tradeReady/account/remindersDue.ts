import { currentTaxYear, rulesFor } from '$lib/data/taxCalculator/taxYearRules';
import { isInMakingTaxDigital, isPaidGross } from '../answerReadings';
import type { ChecklistAnswers } from '../checklistAnswers';
import { keyDatesAfter, type KeyDateKind } from '../keyDates/keyDates';
import { isoDateOf } from '../tradeReadyFormatting';

/** The monthly CIS statement day, reminded beside the key dates. */
export const statementReminderKind = 'statement' as const;

export type ReminderKind = KeyDateKind | typeof statementReminderKind;

export type ReminderDue = { key: string; kind: ReminderKind; dueOn: string; taxYear: string };

/** Every date due tomorrow that a reminder emailed today should name: the person's key dates and, unless paid gross, the CIS statement day. */
export function remindersDueTomorrow(today: Date, answers: ChecklistAnswers): ReminderDue[] {
	const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
	const dueTomorrow = keyDatesAfter(tomorrow, isInMakingTaxDigital(answers)).filter(({ daysAway }) => daysAway === 0);
	const reminders = dueTomorrow.map(({ kind, dueOn, taxYear }) => ({ key: `${kind}:${dueOn}`, kind, dueOn, taxYear }));
	return [...reminders, ...statementDueOn(tomorrow, answers)];
}

function statementDueOn(day: Date, answers: ChecklistAnswers): ReminderDue[] {
	const rules = rulesFor(currentTaxYear(day));
	const { taxMonthEndsOnDay, statementDueDaysAfterTaxMonth } = rules.constructionIndustryScheme;
	const isStatementDay = day.getDate() === taxMonthEndsOnDay + statementDueDaysAfterTaxMonth;
	if (!isStatementDay || isPaidGross(answers)) return [];
	const dueOn = isoDateOf(day);
	return [{ key: `${statementReminderKind}:${dueOn}`, kind: statementReminderKind, dueOn, taxYear: rules.taxYear }];
}
