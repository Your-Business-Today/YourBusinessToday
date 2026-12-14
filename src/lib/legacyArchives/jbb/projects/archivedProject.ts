import {
	isFinishedStage,
	organisationShortCodes,
	projectStageNames,
	valuationCycleNames,
	wordsFor,
	workRankOf
} from './archivedProjectWords';

/** One project as the old portal's Projects table kept it, its fields as the export gave them. */
export type ArchivedProject = {
	projectId: string;
	reference: string;
	name: string;
	clientName: string;
	stage: string;
	stageName: string;
	entity: string;
	isFinished: boolean;
	cycleName: string;
	fields: Record<string, string>;
};

/** A project from its archived row. */
export function archivedProjectOf(fields: Record<string, string>): ArchivedProject {
	const stage = fields.Stage ?? '';
	return {
		projectId: fields.ProjectId ?? '',
		reference: fields.Reference ?? '',
		name: fields.Name ?? '',
		clientName: fields.ClientName ?? '',
		stage,
		stageName: wordsFor(projectStageNames, stage),
		entity: wordsFor(organisationShortCodes, fields.Organisation ?? ''),
		isFinished: isFinishedStage(stage),
		cycleName: wordsFor(valuationCycleNames, fields.ValuationCycle ?? ''),
		fields
	};
}

/** The projects in the portal's work order: live work first, then defects, leads and finished jobs, each A to Z. */
export function inWorkOrder<Project extends ArchivedProject>(projects: Project[]): Project[] {
	return [...projects].sort(byWorkOrder);
}

function byWorkOrder(first: ArchivedProject, second: ArchivedProject): number {
	const rankGap = workRankOf(first.stage) - workRankOf(second.stage);
	if (rankGap !== 0) return rankGap;
	const nameOrder = first.name.localeCompare(second.name, 'en-GB');
	if (nameOrder !== 0) return nameOrder;
	return first.reference.localeCompare(second.reference, 'en-GB');
}
