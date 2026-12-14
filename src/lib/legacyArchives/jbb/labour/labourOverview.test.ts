import { describe, expect, it } from 'vitest';
import { labourOverviewOf } from './labourOverview';

const rows = {
	workers: [{ WorkerId: 'w1', Name: 'Made-up Ash', HourlyRate: '20', IsActive: 'true' }],
	timesheets: [
		{ WorkerId: 'w1', ProjectId: 'p1', WorkedOn: '2026-11-16', Hours: '8', Status: '1', CostAmount: '150', CostCode: 'MU-A' },
		{ WorkerId: 'w1', ProjectId: 'p1', WorkedOn: '2026-11-17', Hours: '4', Status: '0', CostAmount: '', CostCode: 'MU-B' },
		{ WorkerId: 'w1', ProjectId: 'p1', WorkedOn: '2026-10-30', Hours: '8', Status: '1', CostAmount: '160', CostCode: 'MU-A' }
	],
	absences: [{ WorkerId: 'w1', Date: '2026-11-20', Kind: '1' }],
	contracts: [
		{ WorkerId: 'w1', ContractedDaysPerMonth: '18', EffectiveFrom: '2026-01-01' },
		{ WorkerId: 'w1', ContractedDaysPerMonth: '20', EffectiveFrom: '2026-11-10' }
	],
	signOffs: [{ WorkerId: 'w1', WeekStart: '2026-11-16', MonthStart: '2026-11-01', SignedOffByEmail: 'fd@made-up.example', SignedOffAt: '2026-11-21T10:00:00' }],
	costCentres: [{ Code: 'MU-A', Name: 'Made-up brickwork', IsActive: 'true' }],
	projects: [{ ProjectId: 'p1', Name: 'Made-up Row' }]
};

describe('the labour overview', () => {
	it('projects contracted days at the day rate, less days off', () => {
		const overview = labourOverviewOf(rows, '2026-11');
		expect(overview.workers[0].contractedDays).toBe(20);
		expect(overview.workers[0].workedDays).toBe(1.5);
		expect(overview.projectedSpend).toBe(3120);
		expect(overview.timeOffCost).toBe(80);
	});

	it('cuts the month by site and by cost code, the costliest first', () => {
		const overview = labourOverviewOf(rows, '2026-11');
		expect(overview.sites).toEqual([{ key: 'p1', name: 'Made-up Row', trade: '', days: 1.5, cost: 230 }]);
		expect(overview.costCodes.map((code) => [code.name, code.trade, code.cost])).toEqual([['MU-A', 'Made-up brickwork', 150], ['MU-B', '', 80]]);
		expect(overview.signOffs[0].week).toBe('w/c 16/11/2026');
	});
});
