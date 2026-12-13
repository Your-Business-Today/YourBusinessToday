import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { keptMoment, madeUpSitePhotos, photoContainer, siteNotesUpdateId, storedPhoto } from './madeUpJbbArchiveSitePhotos';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';


const madeUpUpdate = (progressUpdateId: string, title: string, workDate: string, more: Record<string, string>) => ({
	ProgressUpdateId: progressUpdateId,
	ProjectId: alderRowId,
	Title: title,
	Description: '',
	WorkDate: workDate,
	CreatedAt: keptMoment(workDate),
	CreatedByEmail: 'pm@made-up.example',
	...more
});

const madeUpPhoto = (progressPhotoId: string, progressUpdateId: string, fileName: string, sortOrder: string) => ({
	ProgressPhotoId: progressPhotoId,
	ProgressUpdateId: progressUpdateId,
	FileName: fileName,
	BlobRef: `${photoContainer}/updates/${progressUpdateId}/${fileName}`,
	SortOrder: sortOrder
});

const progressTables: MadeUpExport = {
	ProgressUpdates: [
		madeUpUpdate('mu-update-slab', 'Made-up slab poured', '2026-11-16', {
			Description: 'Made-up ground floor slab poured and floated.',
			WeatherSummary: 'Made-up drizzle',
			WeatherTempHighC: '11'
		}),
		madeUpUpdate(siteNotesUpdateId, 'Site notes — Robin Ash', '2026-11-18', {
			Description: 'Made-up blockwork to first lift on the rear wall.',
			CreatedByEmail: 'robin@made-up.example'
		})
	],
	ProgressPhotos: [madeUpPhoto('mu-photo-1', 'mu-update-slab', 'made-up-slab.jpg', '0')],
	ProgressReports: [
		{
			ProgressReportId: 'mu-report-1',
			ProjectId: alderRowId,
			Title: 'Made-up November report',
			PeriodStart: '2026-11-01',
			PeriodEnd: '2026-11-30',
			CreatedAt: keptMoment('2026-11-30'),
			CreatedByEmail: 'pm@made-up.example'
		}
	],
	ProgressReportSelections: [{ ProgressReportSelectionId: 'mu-sel-1', ProgressReportId: 'mu-report-1', ProgressUpdateId: 'mu-update-slab', SortOrder: '0' }],
	Workers: [{ WorkerId: 'mu-worker-1', Name: 'Made-up Morgan Lee' }],
	ProgressUpdateOnSite: [{ ProgressUpdateOnSiteId: 'mu-onsite-1', ProgressUpdateId: siteNotesUpdateId, WorkerId: 'mu-worker-1' }],
	SitePhotos: madeUpSitePhotos
};

const keptBlobRefs = [...progressTables.ProgressPhotos, ...progressTables.SitePhotos].map((row) => row.BlobRef ?? '');

/** The archive keeping a made-up export with one project's progress, a day of site notes and a site photo pool. */
export function jbbArchiveProgressHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...progressTables }, keptBlobRefs.map((blobRef, place) => storedPhoto(place + 1, blobRef)));
}
