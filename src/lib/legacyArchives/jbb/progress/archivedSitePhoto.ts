import { cardDayOf, workDayOf } from './progressDates';

/** Where a photograph in the site photo pool stood: waiting to be filed, filed onto a day's update, or archived. */
export const SitePhotoStandings = { unfiled: 'unfiled', filed: 'filed', archived: 'archived' } as const;
export type SitePhotoStanding = (typeof SitePhotoStandings)[keyof typeof SitePhotoStandings];

const archiveReasonLabels = ['Not progress', 'No value', 'Document or drawing', 'Screenshot', 'Drawn over', 'Snag or defect', 'Other'];

/** The day a filed photograph went onto, as the pool card named it. */
export type SitePhotoDestination = { label: string; href: string };

const noDestination: SitePhotoDestination = { label: '', href: '' };

/** One photograph in the portal's site photo pool, as its SitePhotos table kept it. */
export type ArchivedSitePhoto = {
	sitePhotoId: string;
	fileName: string;
	blobRef: string;
	uploadedAt: string;
	uploadedByEmail: string;
	standing: SitePhotoStanding;
	destinationLabel: string;
	destinationHref: string;
	archiveReason: string;
	archiveReading: string;
	fileId: string | null;
};

/** What the reader knows of the update a photograph was filed onto. */
export type FiledUpdate = { projectReference: string; workDate: string };

/** A pool photograph from its archived row and the update it was filed onto, when it was filed. */
export function archivedSitePhotoOf(fields: Record<string, string>, filedUpdate: FiledUpdate | null): ArchivedSitePhoto {
	const standing = standingOf(fields);
	const destination = standing === SitePhotoStandings.filed ? destinationOf(fields, filedUpdate) : noDestination;
	const reason = archiveReasonLabels[Number(fields.ArchiveReason ?? '')] ?? '';
	return {
		sitePhotoId: fields.SitePhotoId ?? '',
		fileName: fields.FileName ?? '',
		blobRef: fields.BlobRef ?? '',
		uploadedAt: fields.UploadedAt ?? '',
		uploadedByEmail: fields.UploadedByEmail ?? '',
		standing,
		destinationLabel: destination.label,
		destinationHref: destination.href,
		archiveReason: standing === SitePhotoStandings.archived ? reason : '',
		archiveReading: standing === SitePhotoStandings.archived ? archiveReadingOf(fields, reason) : '',
		fileId: null
	};
}

function standingOf(fields: Record<string, string>): SitePhotoStanding {
	if ((fields.FiledAt ?? '') !== '') return SitePhotoStandings.filed;
	if ((fields.ArchivedAt ?? '') !== '') return SitePhotoStandings.archived;
	return SitePhotoStandings.unfiled;
}

function destinationOf(fields: Record<string, string>, filedUpdate: FiledUpdate | null): SitePhotoDestination {
	const projectId = fields.FiledToProjectId ?? '';
	const day = workDayOf(filedUpdate?.workDate ?? '');
	const label = [filedUpdate?.projectReference ?? '', day].filter((part) => part !== '').join(' · ');
	return { label, href: `/archive/jbb/projects/${projectId}/progress#update-${fields.FiledToProgressUpdateId ?? ''}` };
}

function archiveReadingOf(fields: Record<string, string>, reason: string): string {
	const note = (fields.ArchiveNote ?? '').trim();
	const periodEnd = cardDayOf(fields.ArchivedForPeriodEnd ?? '');
	const week = periodEnd === '' ? '' : ` for the week ending ${periodEnd}`;
	const why = note === '' ? reason : `${reason}: ${note}`;
	return `Archived ${cardDayOf(fields.ArchivedAt ?? '')}${week} · ${why}`;
}

/** The pool newest first by when each photograph was dropped in. */
export function newestDroppedFirst(photos: ArchivedSitePhoto[]): ArchivedSitePhoto[] {
	return [...photos].sort((first, second) => second.uploadedAt.localeCompare(first.uploadedAt));
}
