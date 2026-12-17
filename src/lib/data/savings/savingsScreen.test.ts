import { describe, expect, it } from 'vitest';
import { savingsScreenOf } from './savingsScreen';
import type { Figure } from './figure';

const fullAnswers = { adminHours: '11-20', adminDoneBy: 'Office manager', timeBackAreas: ['Enquiries', 'Quotes', 'Invoicing'] };

const hourlyCostOfAnOfficeManager = 32500 / 1725;

function taskOf(answers: Record<string, string | string[]>, label: string) {
	return savingsScreenOf(answers).tasks.find((task) => task.label === label);
}

function amountOf(figure: Figure | null | undefined): number | undefined {
	return figure?.amount;
}

describe('the savings screen', () => {
	it('spreads the admin hours band over the areas ticked, giving back 90% the system does and 60% a person approves', () => {
		expect(amountOf(taskOf(fullAnswers, 'Enquiries')?.hoursAWeek)).toBe(5);
		expect(amountOf(taskOf(fullAnswers, 'Enquiries')?.hoursBackAWeek)).toBe(4.5);
		expect(amountOf(taskOf(fullAnswers, 'Quotes')?.hoursBackAWeek)).toBe(3);
	});

	it('works the yearly value from the hours back and the role’s standard cost over a working year', () => {
		const { hoursBackAYear, hourlyCost, yearlyValue } = savingsScreenOf(fullAnswers);
		expect(amountOf(hoursBackAYear)).toBeCloseTo(10.5 * 46);
		expect(amountOf(hourlyCost)).toBeCloseTo(hourlyCostOfAnOfficeManager);
		expect(amountOf(yearlyValue)).toBeCloseTo(10.5 * 46 * hourlyCostOfAnOfficeManager);
	});

	it('counts no software as replaced, since spend is asked after the first terms, and takes the fee away for the net', () => {
		const { subscriptionsReplaced, yearlyValue, net } = savingsScreenOf(fullAnswers);
		expect(amountOf(subscriptionsReplaced)).toBe(0);
		expect(amountOf(net)).toBeCloseTo(yearlyValue.amount - 12000);
	});

	it('ends the tasks with the work no system takes on, still done by a person', () => {
		const lastTask = savingsScreenOf(fullAnswers).tasks.at(-1);
		expect(lastTask).toMatchObject({ level: 'doneByPerson', hoursAWeek: null });
	});

	it('takes every area and the middle band, as stated assumptions, when they were skipped or "Not sure"', () => {
		const notSureAnswers = { adminHours: 'Not sure' };
		const { tasks } = savingsScreenOf(notSureAnswers);
		const enquiries = taskOf(notSureAnswers, 'Enquiries');
		const enquiryHours = enquiries?.hoursAWeek;
		const [hoursBasis] = enquiryHours?.basis ?? [];
		expect(tasks).toHaveLength(9);
		expect(amountOf(enquiryHours)).toBeCloseTo(15 / 8);
		expect(hoursBasis.statement).toContain('Not answered, so taken as 11-20');
	});

	it('opens every figure to the answers it came from', () => {
		const { net, hourlyCost } = savingsScreenOf(fullAnswers);
		const labels = net.basis.map((basis) => basis.label);
		expect(labels).toContain('Hours a week on admin');
		expect(labels).toContain("Your Business Today's fee");
		expect(hourlyCost.basis[0]).toMatchObject({ isAssumption: false, statement: 'They answered Office manager.' });
	});
});
