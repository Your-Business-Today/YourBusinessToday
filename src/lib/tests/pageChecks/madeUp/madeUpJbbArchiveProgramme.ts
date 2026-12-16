import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptDay = (day: string) => `${day}T00:00:00.0000000+00:00`;
const contractBaselineId = 'mu-baseline-contract';

const madeUpTask = (programmeTaskId: string, title: string, start: string, end: string, progressPercent: string) => ({
	ProgrammeTaskId: programmeTaskId,
	ProjectId: alderRowId,
	Title: title,
	PlannedStart: keptDay(start),
	PlannedEnd: keptDay(end),
	ProgressPercent: progressPercent,
	BoqLineItemId: ''
});

const baselinedTask = (programmeTaskId: string, title: string, start: string, end: string) => ({
	ProgrammeBaselineTaskId: `mu-baselined-${programmeTaskId}`,
	ProgrammeBaselineId: contractBaselineId,
	ProgrammeTaskId: programmeTaskId,
	Title: title,
	PlannedStart: keptDay(start),
	PlannedEnd: keptDay(end)
});

const programmeTables: MadeUpExport = {
	ProgrammeTasks: [
		madeUpTask('mu-task-scaffold', 'Made-up scaffolding', '2026-09-07', '2026-09-18', '100'),
		madeUpTask('mu-task-roof', 'Made-up roof covering', '2026-09-21', '2026-10-23', '60')
	],
	ProgrammeTaskLinks: [
		{ ProgrammeTaskLinkId: 'mu-link', ProjectId: alderRowId, PredecessorTaskId: 'mu-task-scaffold', SuccessorTaskId: 'mu-task-roof', LagDays: '0' }
	],
	ProgrammeBaselines: [
		{ ProgrammeBaselineId: contractBaselineId, ProjectId: alderRowId, Label: 'Made-up contract programme', TakenAt: '2026-09-01T09:30:00.0000000+00:00', TakenByEmail: 'pm@made-up.example' }
	],
	ProgrammeBaselineTasks: [
		baselinedTask('mu-task-scaffold', 'Made-up scaffolding', '2026-09-07', '2026-09-18'),
		baselinedTask('mu-task-roof', 'Made-up roof covering', '2026-09-21', '2026-10-09')
	],
	ProgrammeTaskCostCentres: [{ ProgrammeTaskCostCentreId: 'mu-centre', ProjectId: alderRowId, ProgrammeTaskId: 'mu-task-roof', CostCode: 'MU-ROOF' }],
	ProgrammeVariationEffects: [
		{ ProgrammeVariationEffectId: 'mu-effect', ProjectId: alderRowId, VariationOrderId: 'mu-prog-v3', ProgrammeTaskId: 'mu-task-roof', DelayDays: '5', Note: '' }
	],
	VariationOrderQuotes: [
		{ VariationOrderQuoteId: 'mu-prog-v3', ProjectId: alderRowId, Number: '3', Title: 'Made-up extra rooflight', Status: '1', CostCode: 'MU-ROOF', IssuedAt: keptDay('2026-10-01') }
	],
	Requests: [
		{
			RequestId: 'mu-prog-eot',
			ProjectId: alderRowId,
			Kind: '6',
			Status: '1',
			Number: '9',
			Reference: 'EOT-01',
			Title: 'Made-up roof delay',
			RaisedAt: keptDay('2026-10-12'),
			EotDaysClaimed: '14',
			EotDaysGranted: ''
		}
	]
};

/** The archive keeping a made-up export with one project's programme: two tasks, a baseline it has slipped against, a variation's push and an Extension of Time. */
export function jbbArchiveProgrammeHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...programmeTables });
}
