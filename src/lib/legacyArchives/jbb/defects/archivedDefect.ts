import type { BadgeTone } from '$lib/components/site/badgeTones';
import { archiveHref } from '../jbbArchiveSite';
import { defectStatusNameOf, defectStatusToneOf } from './defectWords';

/** One defect as the portal's Defects table kept it. */
export type ArchivedDefect = {
	defectId: string;
	reference: string;
	location: string;
	description: string;
	statusName: string;
	statusTone: BadgeTone;
	raisedAt: string;
	resolvedAt: string;
	sentToSupplierAt: string;
	sentToSupplierBy: string;
	assignedToEmail: string;
	subcontractorId: string;
	isFromDailyLog: boolean;
	raisedByEmail: string;
	href: string;
};

const referenceDigits = 4;

/** A defect from its kept row, numbered DEF-0001 as the portal numbered it. */
export function archivedDefectOf(fields: Record<string, string>): ArchivedDefect {
	const defectId = fields.DefectId ?? '';
	const status = fields.Status ?? '';
	return {
		defectId,
		reference: `DEF-${(fields.Number ?? '').padStart(referenceDigits, '0')}`,
		location: fields.Location ?? '',
		description: fields.Description ?? '',
		statusName: defectStatusNameOf(status),
		statusTone: defectStatusToneOf(status),
		raisedAt: fields.RaisedAt ?? '',
		resolvedAt: fields.ResolvedAt ?? '',
		sentToSupplierAt: fields.SentToSupplierAt ?? '',
		sentToSupplierBy: fields.SentToSupplierByEmail ?? '',
		assignedToEmail: fields.AssignedToEmail ?? '',
		subcontractorId: fields.SubcontractorId ?? '',
		isFromDailyLog: (fields.ProgressUpdateId ?? '') !== '',
		raisedByEmail: fields.RaisedByEmail ?? '',
		href: defectHrefOf(fields.ProjectId ?? '', defectId)
	};
}

/** The defects newest raised first, as the register listed them. */
export function defectsInRegisterOrder(defects: ArchivedDefect[]): ArchivedDefect[] {
	return [...defects].sort((first, second) => second.raisedAt.localeCompare(first.raisedAt));
}

/** Where a project's defects register opens in the archive. */
export const defectsHrefOf = (projectId: string): string => archiveHref(`/projects/${projectId}/defects`);

/** Where one defect opens in the archive. */
export const defectHrefOf = (projectId: string, defectId: string): string => `${defectsHrefOf(projectId)}/${defectId}`;
