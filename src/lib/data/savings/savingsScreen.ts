import { otherArea, timeBackAreas } from '$lib/data/preOnboarding/tapCardChoices';
import { choiceAnswer, derivedFigure, statedAssumption, type Figure } from './figure';
import { automationLevels, officeTaskLevels, workKeptByPeople, type AutomationLevel, type TimeBackArea } from './officeTasks';
import { adminHoursMiddles, monthsAYear, shareGivenBack, skippedAdminHours, skippedRole, softwareAskedLater, standardRoleCosts, workingYear, ybtMonthlyFee } from './savingsAssumptions';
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

const everyAreaButOther = timeBackAreas.filter((area) => area !== otherArea);

function isTimeBackArea(candidate: string): candidate is TimeBackArea {
	return candidate in officeTaskLevels;
}

function areasTicked(answers: PreOnboardingAnswers): TimeBackArea[] {
	const ticked = answers.timeBackAreas;
	const areas = Array.isArray(ticked) ? ticked.filter(isTimeBackArea) : [];
	return areas.length === 0 ? everyAreaButOther : areas;
}

function adminHoursOf(answers: PreOnboardingAnswers): Figure {
	return choiceAnswer(answers, 'adminHours', 'Hours a week on admin', adminHoursMiddles, skippedAdminHours);
}

function taskRowOf(area: TimeBackArea, hoursEach: Figure): OfficeTaskRow {
	const level = officeTaskLevels[area];
	const levelWords = automationLevels[level].toLowerCase();
	const sharePercent = shareGivenBack[level] * percent;
	const share = statedAssumption(`Hours given back when ${levelWords}`, shareGivenBack[level], `Taken as ${sharePercent}% of the hours.`);
	return { label: area, level, hoursAWeek: hoursEach, hoursBackAWeek: derivedFigure(hoursEach.amount * share.amount, [hoursEach, share]) };
}

function taskRowsOf(answers: PreOnboardingAnswers): OfficeTaskRow[] {
	const areas = areasTicked(answers);
	const adminHours = adminHoursOf(answers);
	const spread = statedAssumption('Hours in each area', 1 / areas.length, `Their admin hours spread evenly over the ${areas.length} areas they want time back from.`);
	const hoursEach = derivedFigure(adminHours.amount * spread.amount, [adminHours, spread]);
	return areas.map((area) => taskRowOf(area, hoursEach));
}

function hoursBackAYearOf(tasks: OfficeTaskRow[]): Figure {
	const weeks = statedAssumption('Working weeks a year', workingYear.weeks, `Taken as ${workingYear.weeks}, a year less holidays and bank holidays.`);
	const hoursBack = tasks.flatMap((task) => (task.hoursBackAWeek === null ? [] : [task.hoursBackAWeek]));
	const hoursAWeek = hoursBack.reduce((total, figure) => total + figure.amount, 0);
	return derivedFigure(hoursAWeek * weeks.amount, [...hoursBack, weeks]);
}

function hourlyCostOf(answers: PreOnboardingAnswers): Figure {
	const yearlyCost = choiceAnswer(answers, 'adminDoneBy', 'Standard yearly cost of the role doing the admin', standardRoleCosts, skippedRole);
	const hours = workingYear.weeks * workingYear.hoursAWeek;
	const year = statedAssumption('Hours in a working year', hours, `Taken as ${workingYear.weeks} weeks of ${workingYear.hoursAWeek} hours, with the role's standard cost spread over them.`);
	return derivedFigure(yearlyCost.amount / year.amount, [yearlyCost, year]);
}

/** Works the savings out from the answers alone; a skipped answer becomes a stated assumption, never a blank. */
export function savingsScreenOf(answers: PreOnboardingAnswers): SavingsScreen {
	const tasks = [...taskRowsOf(answers), keptByPeopleRow];
	const hoursBackAYear = hoursBackAYearOf(tasks);
	const hourlyCost = hourlyCostOf(answers);
	const yearlyValue = derivedFigure(hoursBackAYear.amount * hourlyCost.amount, [hoursBackAYear, hourlyCost]);
	const subscriptionsReplaced = statedAssumption('Subscriptions replaced', 0, softwareAskedLater);
	const ybtFee = statedAssumption("Your Business Today's fee", ybtMonthlyFee * monthsAYear, `Taken as £${ybtMonthlyFee.toLocaleString('en-GB')} a month, the lowest fee on record, until the meeting settles it.`);
	const net = derivedFigure(yearlyValue.amount + subscriptionsReplaced.amount - ybtFee.amount, [yearlyValue, subscriptionsReplaced, ybtFee]);
	return { tasks, hoursBackAYear, hourlyCost, yearlyValue, subscriptionsReplaced, ybtFee, net };
}
