import { describe, expect, it } from 'vitest';
import { savingsScreenOf } from './savingsScreen';
import type { Figure } from './figure';

const fullAnswers = {
	bookingHours: 10,
	quotingHours: 5,
	invoicingHours: 5,
	paperworkHours: 0,
	customerUpdateHours: 0,
	copyingHours: 0,
	busiestRoleBand: '£25,000 to £35,000',
	jobManagementSpend: 100,
	accountsSpend: 50
};

const hourlyCostOfTheBand = 30000 / 1725;

function taskOf(answers: Record<string, string | number>, label: string) {
	return savingsScreenOf(answers).tasks.find((task) => task.label === label);
}

function amountOf(figure: Figure | null | undefined): number | undefined {
	return figure?.amount;
}

describe('the savings screen', () => {
	it('gives back 90% of a task the system does and 60% of one a person approves', () => {
		const booking = taskOf(fullAnswers, 'Booking work and appointments');
		const quoting = taskOf(fullAnswers, 'Quoting and estimating');
		expect(amountOf(booking?.hoursBackAWeek)).toBe(9);
		expect(amountOf(quoting?.hoursBackAWeek)).toBe(3);
	});

	it('works the yearly value from the hours back and the band’s middle salary over a working year', () => {
		const { hoursBackAYear, hourlyCost, yearlyValue } = savingsScreenOf(fullAnswers);
		expect(amountOf(hoursBackAYear)).toBe(15 * 46);
		expect(amountOf(hourlyCost)).toBeCloseTo(hourlyCostOfTheBand);
		expect(amountOf(yearlyValue)).toBeCloseTo(690 * hourlyCostOfTheBand);
	});

	it('counts only the software YBT replaces, and takes the fee away for the net', () => {
		const { subscriptionsReplaced, yearlyValue, net } = savingsScreenOf(fullAnswers);
		expect(amountOf(subscriptionsReplaced)).toBe(1200);
		expect(amountOf(net)).toBeCloseTo(yearlyValue.amount + 1200 - 12000);
	});

	it('ends the tasks with the work no system takes on, still done by a person', () => {
		const lastTask = savingsScreenOf(fullAnswers).tasks.at(-1);
		expect(lastTask).toMatchObject({ level: 'doneByPerson', hoursAWeek: null });
	});

	it('shows a skipped answer as a stated assumption, not a blank', () => {
		const copying = taskOf({}, 'Copying information from one system to another');
		const hours = copying?.hoursAWeek;
		const [basis] = hours?.basis ?? [];
		expect(amountOf(hours)).toBe(3);
		expect(basis).toMatchObject({ isAssumption: true });
		expect(basis.statement).toContain('Not answered, so taken as 3');
	});

	it('opens every figure to the answers it came from', () => {
		const { net, hourlyCost } = savingsScreenOf(fullAnswers);
		const labels = net.basis.map((basis) => basis.label);
		expect(labels).toContain('Booking work and appointments (hours a week)');
		expect(labels).toContain("Your Business Today's fee");
		expect(hourlyCost.basis[0]).toMatchObject({ isAssumption: false, statement: 'They answered £25,000 to £35,000.' });
	});
});
