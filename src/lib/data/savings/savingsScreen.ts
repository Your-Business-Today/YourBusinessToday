import { preOnboardingQuestions } from '$lib/data/preOnboarding/preOnboardingQuestions';
import { choiceAnswer, derivedFigure, numberAnswer, statedAssumption, type Figure } from './figure';
import { automationLevels, officeTasks, replacedSubscriptionKeys, workKeptByPeople, type AutomationLevel } from './officeTasks';
import { monthsAYear, salaryBandMiddles, shareGivenBack, skippedSalaryBand, skippedSpend, skippedTaskHours, workingYear, ybtMonthlyFee } from './savingsAssumptions';
import type { PreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';

/** One task on the screen: what it takes today, how YBT runs it, and the hours that gives back; none for work kept by people. */
export type OfficeTaskRow = { label: string; level: AutomationLevel; hoursAWeek: Figure | null; hoursBackAWeek: Figure | null };

const keptByPeopleRow: OfficeTaskRow = { label: workKeptByPeople, level: 'doneByPerson', hoursAWeek: null, hoursBackAWeek: null };

/** Everything the savings screen shows, every figure opening to what it was worked out from. */
export type SavingsScreen = {
	tasks: OfficeTaskRow[];
	hoursBackAYear: Figure;
	hourlyCost: Figure;
	yearlyValue: Figure;
	subscriptionsReplaced: Figure;
	ybtFee: Figure;
	net: Figure;
};

const percent = 100;

const fieldLabels = new Map(preOnboardingQuestions.flatMap((question) => question.fields).map((field) => [field.key, field.label]));

function labelOf(key: string): string {
	return fieldLabels.get(key) ?? key;
}

function taskRowOf(answers: PreOnboardingAnswers, hoursKey: string, level: AutomationLevel): OfficeTaskRow {
	const label = labelOf(hoursKey);
	const hoursAWeek = numberAnswer(answers, hoursKey, `${label} (hours a week)`, skippedTaskHours[hoursKey]);
	const levelWords = automationLevels[level].toLowerCase();
	const sharePercent = shareGivenBack[level] * percent;
	const share = statedAssumption(`Hours given back when ${levelWords}`, shareGivenBack[level], `Taken as ${sharePercent}% of the hours.`);
	return { label, level, hoursAWeek, hoursBackAWeek: derivedFigure(hoursAWeek.amount * share.amount, [hoursAWeek, share]) };
}

function hoursBackAYearOf(tasks: OfficeTaskRow[]): Figure {
	const weeks = statedAssumption('Working weeks a year', workingYear.weeks, `Taken as ${workingYear.weeks}, a year less holidays and bank holidays.`);
	const hoursBack = tasks.flatMap((task) => (task.hoursBackAWeek === null ? [] : [task.hoursBackAWeek]));
	const hoursAWeek = hoursBack.reduce((total, figure) => total + figure.amount, 0);
	return derivedFigure(hoursAWeek * weeks.amount, [...hoursBack, weeks]);
}

function hourlyCostOf(answers: PreOnboardingAnswers): Figure {
	const salary = choiceAnswer(answers, 'busiestRoleBand', `${labelOf('busiestRoleBand')} of the role doing the work`, salaryBandMiddles, skippedSalaryBand);
	const hours = workingYear.weeks * workingYear.hoursAWeek;
	const year = statedAssumption('Hours in a working year', hours, `Taken as ${workingYear.weeks} weeks of ${workingYear.hoursAWeek} hours, with the band's middle salary spread over them.`);
	return derivedFigure(salary.amount / year.amount, [salary, year]);
}

function subscriptionsReplacedOf(answers: PreOnboardingAnswers): Figure {
	const spends = replacedSubscriptionKeys.map((key) => numberAnswer(answers, key, labelOf(key), skippedSpend));
	const monthly = spends.reduce((total, spend) => total + spend.amount, 0);
	return derivedFigure(monthly * monthsAYear, spends);
}

/** Works the savings out from the answers alone; a skipped answer becomes a stated assumption, never a blank. */
export function savingsScreenOf(answers: PreOnboardingAnswers): SavingsScreen {
	const tasks = [...officeTasks.map((task) => taskRowOf(answers, task.hoursKey, task.level)), keptByPeopleRow];
	const hoursBackAYear = hoursBackAYearOf(tasks);
	const hourlyCost = hourlyCostOf(answers);
	const yearlyValue = derivedFigure(hoursBackAYear.amount * hourlyCost.amount, [hoursBackAYear, hourlyCost]);
	const subscriptionsReplaced = subscriptionsReplacedOf(answers);
	const ybtFee = statedAssumption("Your Business Today's fee", ybtMonthlyFee * monthsAYear, `Taken as £${ybtMonthlyFee.toLocaleString('en-GB')} a month, the lowest fee on record, until the meeting settles it.`);
	const net = derivedFigure(yearlyValue.amount + subscriptionsReplaced.amount - ybtFee.amount, [yearlyValue, subscriptionsReplaced, ybtFee]);
	return { tasks, hoursBackAYear, hourlyCost, yearlyValue, subscriptionsReplaced, ybtFee, net };
}
