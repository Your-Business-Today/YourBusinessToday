import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptMoment = (day: string, clock: string) => `${day}T${clock}:00.0000000+00:00`;

const madeUpWorker = (workerId: string, name: string, more: Record<string, string>) => ({
	WorkerId: workerId,
	Name: name,
	SubcontractorId: '',
	HourlyRate: '18.5',
	IsActive: 'true',
	ContactEmail: '',
	IsSoleTrader: 'false',
	RetiredAt: '',
	...more
});

const madeUpTimesheet = (timesheetId: string, workerId: string, day: string, status: string, more: Record<string, string>) => ({
	TimesheetId: timesheetId,
	ProjectId: alderRowId,
	PersonEmail: '',
	WorkedOn: day,
	Hours: '8.00',
	CostCode: 'MU-BRICK',
	WorkerId: workerId,
	Status: status,
	IsFiledLate: 'false',
	EnteredByEmail: '',
	CostAmount: '',
	RejectionReason: '',
	...more
});

export const labourTables: MadeUpExport = {
	Workers: [
		madeUpWorker('mu-worker-morgan', 'Made-up Morgan Lee', { ContactEmail: 'morgan@made-up.example', SubcontractorId: 'mu-sub-1' }),
		madeUpWorker('mu-worker-quinn', 'Made-up Quinn Ash', { IsSoleTrader: 'true', HourlyRate: '20' }),
		madeUpWorker('mu-worker-rowan', 'Made-up Rowan Hale', { IsActive: 'false', RetiredAt: keptMoment('2026-10-01', '09:00') })
	],
	Subcontractors: [{ SubcontractorId: 'mu-sub-1', CompanyName: 'Made-up Brickwork Ltd' }],
	Timesheets: [
		madeUpTimesheet('mu-ts-1', 'mu-worker-morgan', '2026-11-16', '1', { CostAmount: '148.0000' }),
		madeUpTimesheet('mu-ts-2', 'mu-worker-quinn', '2026-11-17', '0', { IsFiledLate: 'true', Hours: '7.50', EnteredByEmail: 'pm@made-up.example' }),
		madeUpTimesheet('mu-ts-3', 'mu-worker-morgan', '2026-11-18', '2', { RejectionReason: 'Made-up wrong site' }),
		madeUpTimesheet('mu-ts-4', 'mu-worker-quinn', '2026-11-19', '0', { CostCode: '' }),
		madeUpTimesheet('mu-ts-5', 'mu-worker-morgan', '2026-11-10', '1', { CostAmount: '148.0000', CostCode: 'MU-SCAFF' })
	],
	SiteAttendances: [
		{
			SiteAttendanceId: 'mu-att-1',
			ProjectId: alderRowId,
			WorkerId: 'mu-worker-morgan',
			WorkDate: '2026-11-16',
			SignedInAt: keptMoment('2026-11-16', '07:30'),
			SignedOutAt: keptMoment('2026-11-16', '16:15')
		},
		{ SiteAttendanceId: 'mu-att-2', ProjectId: alderRowId, WorkerId: 'mu-worker-quinn', WorkDate: '2026-11-17', SignedInAt: keptMoment('2026-11-17', '08:05'), SignedOutAt: '' }
	],
	SiteWorkerExclusions: [{ SiteWorkerExclusionId: 'mu-ex-1', ProjectId: alderRowId, WorkerId: 'mu-worker-quinn' }]
};

/** The archive keeping a made-up export with its workers and one project's labour. */
export function jbbArchiveLabourHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...labourTables });
}
