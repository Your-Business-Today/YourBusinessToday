/** One photograph on a progress update as the portal's ProgressPhotos table kept it, with the stored file it names. */
export type ArchivedProgressPhoto = {
	progressPhotoId: string;
	progressUpdateId: string;
	fileName: string;
	blobRef: string;
	sortOrder: number;
	fileId: string | null;
};

/** A progress photograph from its archived row; its stored file is found by the reader. */
export function archivedProgressPhotoOf(fields: Record<string, string>): ArchivedProgressPhoto {
	return {
		progressPhotoId: fields.ProgressPhotoId ?? '',
		progressUpdateId: fields.ProgressUpdateId ?? '',
		fileName: fields.FileName ?? '',
		blobRef: fields.BlobRef ?? '',
		sortOrder: Number(fields.SortOrder ?? '0'),
		fileId: null
	};
}

/** An update's photographs in the order the portal's strip showed them. */
export function inStripOrder(photos: ArchivedProgressPhoto[]): ArchivedProgressPhoto[] {
	return [...photos].sort((first, second) => first.sortOrder - second.sortOrder);
}

/** The address a kept photograph is opened at in the archive; none when its file was not kept. */
export function photoHrefOf(fileId: string | null): string | null {
	if (fileId === null) return null;
	return `/archive/jbb/files/${fileId}`;
}
