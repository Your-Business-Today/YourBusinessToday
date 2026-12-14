import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { labourTables } from './madeUpJbbArchiveLabour';
import { projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptDay = (day: string) => `${day}T00:00:00.0000000`;

const monthTables: MadeUpExport = {
	WorkerAbsences: [
		{ WorkerAbsenceId: 'mu-abs-1', WorkerId: 'mu-worker-morgan', Date: keptDay('2026-11-20'), Kind: '0', Note: 'Made-up holiday' },
		{ WorkerAbsenceId: 'mu-abs-2', WorkerId: 'mu-worker-quinn', Date: keptDay('2026-11-18'), Kind: '1', Note: '' }
	],
	WorkerContracts: [
		{ WorkerContractId: 'mu-con-1', WorkerId: 'mu-worker-morgan', ContractedDaysPerMonth: '20', EffectiveFrom: keptDay('2026-01-01') },
		{ WorkerContractId: 'mu-con-2', WorkerId: 'mu-worker-quinn', ContractedDaysPerMonth: '18', EffectiveFrom: keptDay('2026-11-01') }
	],
	LabourWeekSignOffs: [
		{
			WorkerId: 'mu-worker-morgan',
			WeekStart: keptDay('2026-11-09'),
			MonthStart: keptDay('2026-11-01'),
			SignedOffByEmail: 'director@made-up.example',
			SignedOffAt: '2026-11-14T10:00:00.0000000+00:00'
		}
	],
	CostCenters: [
		{ Code: 'MU-BRICK', Name: 'Made-up brickwork', IsActive: 'true' },
		{ Code: 'MU-SCAFF', Name: 'Made-up scaffolding', IsActive: 'true' }
	]
};

/** The archive keeping a made-up export with a month of labour: timesheets, time off, contracts and a week signed off. */
export function jbbArchiveLabourMonthHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...labourTables, ...monthTables });
}
