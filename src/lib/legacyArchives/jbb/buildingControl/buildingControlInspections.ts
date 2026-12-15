import type { BadgeTone } from '$lib/components/site/badgeTones';
import { archiveHref } from '../jbbArchiveSite';
import { inspectionStatusNameOf, inspectionStatusToneOf } from './buildingControlWords';
import type { ArchivedBuildingControlFile } from './buildingControlFiles';

/** One inspection stage as the portal's BuildingControlInspections table kept it. */
export type ArchivedInspection = {
	inspectionId: string;
	reference: string;
	number: number;
	displayOrder: number;
	stageName: string;
	statusName: string;
	statusTone: BadgeTone;
	bookedFor: string;
	inspectedAt: string;
	inspectorName: string;
	outcomeNotes: string;
	raisedByEmail: string;
	raisedAt: string;
	href: string;
};

const referenceDigits = 4;
const noFiles = '—';

/** A stage from its kept row, numbered BCI-0001 as the portal numbered it. */
export function archivedInspectionOf(fields: Record<string, string>): ArchivedInspection {
	const inspectionId = fields.BuildingControlInspectionId ?? '';
	const number = fields.Number ?? '';
	const status = fields.Status ?? '';
	return {
		inspectionId,
		reference: `BCI-${number.padStart(referenceDigits, '0')}`,
		number: Number(number),
		displayOrder: Number(fields.DisplayOrder ?? '0'),
		stageName: fields.StageName ?? '',
		statusName: inspectionStatusNameOf(status),
		statusTone: inspectionStatusToneOf(status),
		bookedFor: fields.BookedFor ?? '',
		inspectedAt: fields.InspectedAt ?? '',
		inspectorName: fields.InspectorName ?? '',
		outcomeNotes: fields.OutcomeNotes ?? '',
		raisedByEmail: fields.RaisedByEmail ?? '',
		raisedAt: fields.RaisedAt ?? '',
		href: inspectionHrefOf(fields.ProjectId ?? '', inspectionId)
	};
}

/** The stages in the order the build is signed off in, as the portal listed them. */
export function inspectionsInStageOrder(inspections: ArchivedInspection[]): ArchivedInspection[] {
	return [...inspections].sort((first, second) => first.displayOrder - second.displayOrder || first.number - second.number);
}

/** A stage's Files column: "2 photos, 1 doc", a dash when none. */
export function filesTextOf(files: ArchivedBuildingControlFile[]): string {
	const photoCount = files.filter(({ isPhoto }) => isPhoto).length;
	const documentCount = files.length - photoCount;
	const parts = [countOf(photoCount, 'photo'), countOf(documentCount, 'doc')].filter((part) => part !== '');
	return parts.length === 0 ? noFiles : parts.join(', ');
}

/** Where a project's building control page opens in the archive. */
export const buildingControlHrefOf = (projectId: string): string => archiveHref(`/projects/${projectId}/building-control`);

/** Where one inspection stage opens in the archive. */
export const inspectionHrefOf = (projectId: string, inspectionId: string): string => `${buildingControlHrefOf(projectId)}/inspections/${inspectionId}`;

function countOf(count: number, noun: string): string {
	if (count === 0) return '';
	return count === 1 ? `1 ${noun}` : `${count} ${noun}s`;
}
