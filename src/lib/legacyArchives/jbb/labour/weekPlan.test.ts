import { describe, expect, it } from 'vitest';
import { weekPlanOf } from './weekPlan';

const worker = { WorkerId: 'w1', Name: 'Made-up Ash', HourlyRate: '20', IsActive: 'true' };
const timesheet = (day: string, status: string, more: Record<string, string> = {}) => ({ WorkerId: 'w1', WorkedOn: day, Hours: '8', Status: status, CostAmount: '', ...more });

describe('the week planner', () => {
	it('plans every weekday in at the day rate, less the days recorded off', () => {
		const plan = weekPlanOf({ workers: [worker], timesheets: [], absences: [{ WorkerId: 'w1', Date: '2026-11-18', Kind: '1' }, { WorkerId: 'w1', Date: '2026-11-19', Kind: '0' }] }, '2026-11-16');
		expect(plan.plannedDays).toBe(3.5);
		expect(plan.plannedCost).toBe(560);
		expect(plan.notInDays).toBe(2);
		expect(plan.workers[0].days.map((day) => day.label)).toEqual(['In', 'In', 'Half day', 'Holiday', 'In']);
	});

	it('shows logged hours and costs them at the approved figure, else at the rate', () => {
		const plan = weekPlanOf({ workers: [worker], timesheets: [timesheet('2026-11-16', '1', { CostAmount: '150' }), timesheet('2026-11-17', '0')], absences: [] }, '2026-11-16');
		expect(plan.loggedDays).toBe(2);
		expect(plan.actualCost).toBe(310);
		expect(plan.workers[0].days[0].label).toBe('8 h');
	});
});
