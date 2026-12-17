import { archivedRequestOf } from '../requests/archivedRequest';
import { archivedVariationOf } from '../variations/archivedVariation';
import { bannerOf } from './programmeBanner';
import { criticalRfisOf, programmeClaimsOf } from './programmeClaims';
import { ladClaimOf } from './programmeLadClaims';
import { extensionRowsOf } from './programmeExtensions';
import { movementOf } from './programmeMovement';
import { newestBaselinesFirst, programmeBaselineOf, programmeBaselineTaskOf } from './programmeBaselines';
import { rulerSpanning } from './programmeRuler';
import { drawnDaysOf } from './programmeDrawnDays';
import { inStartOrder, programmeTaskLinkOf, programmeTaskOf } from './programmeTasks';
import { programmeTaskRowsOf } from './programmeTaskRows';
import { programmeTaskCostCentreOf, programmeVariationEffectOf, variationRowsOf } from './programmeVariations';

/** The kept rows of one project the programme page reads, table by table. */
export type ProgrammeRows = {
	tasks: Record<string, string>[];
	links: Record<string, string>[];
	baselines: Record<string, string>[];
	baselineTasks: Record<string, string>[];
	costCentres: Record<string, string>[];
	variationEffects: Record<string, string>[];
	variations: Record<string, string>[];
	requests: Record<string, string>[];
	lads: Record<string, string>[];
};

/** A project's programme as the portal's Programme tab showed it, measured against its latest baseline as at the export. */
export function archivedProgrammeOf(rows: ProgrammeRows, asAt: string) {
	const tasks = inStartOrder(rows.tasks.map(programmeTaskOf));
	const baselines = newestBaselinesFirst(rows.baselines.map(programmeBaselineOf));
	const baseline = baselines[0] ?? null;
	const ofBaseline = rows.baselineTasks.filter((fields) => fields.ProgrammeBaselineId === baseline?.programmeBaselineId);
	const baselineTasks = ofBaseline.map(programmeBaselineTaskOf);
	const movement = movementOf(tasks, baselineTasks);
	const requests = rows.requests.map((fields) => archivedRequestOf(fields, asAt));
	const facts = { costCentres: rows.costCentres.map(programmeTaskCostCentreOf), effects: rows.variationEffects.map(programmeVariationEffectOf) };
	const links = rows.links.map(programmeTaskLinkOf);
	const variationRows = variationRowsOf(rows.variations.map(archivedVariationOf), tasks, facts);
	const extensionRows = extensionRowsOf(requests, movement);
	return {
		taskRows: programmeTaskRowsOf({ tasks, links, baselineTasks, movement, variationRows }),
		baselines,
		banner: bannerOf(baseline, movement, tasks.length > 0, requests),
		variationRows,
		extensionRows,
		claims: programmeClaimsOf(requests, rows.lads.map(ladClaimOf)),
		criticalRfis: criticalRfisOf(requests),
		ruler: rulerSpanning(drawnDaysOf(tasks, baselineTasks, variationRows, extensionRows), asAt)
	};
}

export type ArchivedProgramme = ReturnType<typeof archivedProgrammeOf>;
