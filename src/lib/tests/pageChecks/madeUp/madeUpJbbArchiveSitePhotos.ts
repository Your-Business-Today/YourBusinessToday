import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import { alderRowId } from './madeUpJbbArchiveProjects';
import type { MadeUpRow } from '../standIn/madeUpData';

export const siteNotesUpdateId = 'mu-update-notes';
export const photoContainer = 'progress-photos';

export const keptMoment = (day: string) => `${day}T09:00:00.0000000+00:00`;

const madeUpSitePhoto = (sitePhotoId: string, fileName: string, more: Record<string, string>) => ({
	SitePhotoId: sitePhotoId,
	FileName: fileName,
	BlobRef: `${photoContainer}/pool/${sitePhotoId}/${fileName}`,
	UploadedByEmail: 'site@made-up.example',
	UploadedAt: keptMoment('2026-11-20'),
	FiledAt: '',
	FiledToProjectId: '',
	FiledToProgressUpdateId: '',
	ArchivedAt: '',
	ArchiveReason: '',
	ArchiveNote: '',
	ArchivedForPeriodEnd: '',
	...more
});

/** A made-up site photo pool: one photograph waiting, one filed onto the site notes, one archived as a screenshot. */
export const madeUpSitePhotos = [
	madeUpSitePhoto('mu-pool-waiting', 'made-up-waiting.jpg', { UploadedAt: keptMoment('2026-11-24') }),
	madeUpSitePhoto('mu-pool-filed', 'made-up-filed.jpg', {
		FiledAt: keptMoment('2026-11-21'),
		FiledToProjectId: alderRowId,
		FiledToProgressUpdateId: siteNotesUpdateId
	}),
	madeUpSitePhoto('mu-pool-archived', 'made-up-screenshot.png', {
		ArchivedAt: keptMoment('2026-11-22'),
		ArchiveReason: '3',
		ArchivedForPeriodEnd: '2026-11-19'
	})
];

/** The archive's stored copy of a made-up photograph, at its place in the made-up holding. */
export const storedPhoto = (place: number, blobRef: string): MadeUpRow => {
	const filePath = blobRef.slice(photoContainer.length + 1);
	return {
		id: `99999999-9999-4999-8999-0000000006${String(place).padStart(2, '0')}`,
		archive_id: madeUpJbbArchiveId,
		container: photoContainer,
		file_path: filePath,
		folder_path: filePath.slice(0, filePath.lastIndexOf('/')),
		byte_count: 4096,
		sha256: String(place).repeat(64).slice(0, 64),
		arrived_at: '2026-12-03T15:20:00Z'
	};
};
