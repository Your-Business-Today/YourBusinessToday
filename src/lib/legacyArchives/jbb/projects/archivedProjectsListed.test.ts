import { describe, expect, it } from 'vitest';
import { archivedProjectListings, newestLockByProject } from './archivedProjectsListed';
import { archivedFieldListOf, columnInWords } from './archivedFieldList';

const asAt = '2026-10-01T09:00:00Z';
const madeUpProject = (projectId: string, name: string, stage: string, anchor: string) => ({
	ProjectId: projectId,
	Reference: `MU-${projectId}`,
	Name: name,
	Stage: stage,
	Organisation: '0',
	NextExpectedValuationDate: anchor,
	ValuationCycle: '2'
});

describe('the archived projects list', () => {
	it('keeps the newest lock of each project and ignores claims never locked', () => {
		const claims = [
			{ ProjectId: 'a', LockedAt: '2026-08-01T10:00:00Z' },
			{ ProjectId: 'a', LockedAt: '2026-09-01T10:00:00Z' },
			{ ProjectId: 'b', LockedAt: '' }
		];
		const locks = newestLockByProject(claims);
		expect(locks.get('a')).toBe('2026-09-01T10:00:00Z');
		expect(locks.has('b')).toBe(false);
	});

	it('moves the next valuation on past a lock and reads its standing at the export', () => {
		const projects = [madeUpProject('a', 'Alder Row', '4', '2026-09-02T00:00:00Z'), madeUpProject('b', 'Birch Lane', '7', '')];
		const claims = [{ ProjectId: 'a', LockedAt: '2026-09-03T10:00:00Z' }];
		const [alder, birch] = archivedProjectListings(projects, claims, asAt);
		expect(alder.nextDueOn).toBe('2026-09-30T00:00:00.000Z');
		expect(alder.dueStanding).toBe('overdue');
		expect(birch.dueStanding).toBe('finished');
	});
});

describe('a settings pane listing a kept row', () => {
	it('names the columns in words, leaves out keys and reads moments as days', () => {
		const fields = archivedFieldListOf({
			ProjectContractId: 'x',
			ContractAdministratorName: '',
			ContractDate: '2026-03-04T00:00:00.0000000+00:00'
		});
		expect(fields).toEqual([
			{ label: 'Contract administrator name', value: 'Not set' },
			{ label: 'Contract date', value: '4 Mar 2026' }
		]);
		expect(columnInWords('DefectsLiabilityPeriodMonths')).toBe('Defects liability period months');
	});
});
