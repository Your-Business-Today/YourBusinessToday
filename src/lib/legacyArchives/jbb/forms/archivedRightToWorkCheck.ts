import { isKeptTrue, keptDayOf } from '../labour/labourFigures';

const engagedAsLabels: Record<string, string> = { '0': 'Employee', '1': 'Individual subcontractor' };
const routeLabels: Record<string, string> = { '0': 'Original passport seen', '1': 'Share code (Home Office online)', '2': 'IDSP report' };
const seenViaLabels: Record<string, string> = { '0': 'In person', '1': 'Video call' };
const keptCodes = { employee: '0', passportSeen: '0', pass: '0' } as const;

/**
 * One right to work check as the register kept it. The share code and the document's own reference are never carried:
 * the page says only whether one was recorded.
 */
export type ArchivedRightToWorkCheck = {
	checkId: string;
	personName: string;
	jobRole: string;
	engagedAs: string;
	isEmployee: boolean;
	engagedSince: string;
	route: string;
	needsAReference: boolean;
	hasReference: boolean;
	idspProvider: string;
	seenVia: string;
	checkedByName: string;
	checkedOn: string;
	recordedOn: string;
	isDocumentGenuine: boolean;
	isLikenessConfirmed: boolean;
	isPermittedToDoTheWork: boolean;
	isEvidenceFiled: boolean;
	isTimeLimited: boolean;
	permissionExpiresOn: string;
	followUpOn: string;
	isPass: boolean;
	evidenceUploadId: string;
	engagementEndedOn: string;
	confirmedOn: string;
};

/** A check from its archived row, each choice in the register's words. */
export function archivedRightToWorkCheckOf(fields: Record<string, string>): ArchivedRightToWorkCheck {
	const routeCode = fields.Route ?? '';
	return {
		checkId: fields.RightToWorkCheckId ?? '',
		personName: fields.PersonName ?? '',
		jobRole: fields.JobRole ?? '',
		engagedAs: engagedAsLabels[fields.EngagedAs ?? ''] ?? '',
		isEmployee: fields.EngagedAs === keptCodes.employee,
		engagedSince: keptDayOf(fields.EngagedSince),
		route: routeLabels[routeCode] ?? '',
		needsAReference: routeCode !== keptCodes.passportSeen,
		hasReference: (fields.Reference ?? '').trim() !== '',
		idspProvider: fields.IdspProvider ?? '',
		seenVia: seenViaLabels[fields.SeenVia ?? ''] ?? '',
		checkedByName: fields.CheckedByName ?? '',
		checkedOn: keptDayOf(fields.CheckedOn),
		recordedOn: keptDayOf(fields.RecordedAt),
		isDocumentGenuine: isKeptTrue(fields.IsDocumentGenuine),
		isLikenessConfirmed: isKeptTrue(fields.IsLikenessConfirmed),
		isPermittedToDoTheWork: isKeptTrue(fields.IsPermittedToDoTheWork),
		isEvidenceFiled: isKeptTrue(fields.IsEvidenceFiled),
		isTimeLimited: isKeptTrue(fields.IsTimeLimited),
		permissionExpiresOn: keptDayOf(fields.PermissionExpiresOn),
		followUpOn: keptDayOf(fields.FollowUpOn),
		isPass: fields.Outcome === keptCodes.pass,
		evidenceUploadId: fields.EvidenceUploadId ?? '',
		engagementEndedOn: keptDayOf(fields.EngagementEndedOn),
		confirmedOn: keptDayOf(fields.ConfirmedOn)
	};
}

/** Whether the person was still engaged when the export was built. */
export const isStillEngaged = (check: ArchivedRightToWorkCheck): boolean => check.engagementEndedOn === '';
