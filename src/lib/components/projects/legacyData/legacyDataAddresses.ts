import { projectHref, projectSegments } from '../projectAddresses';

const longestValueInList = 80;
const ellipsis = '…';

/** Where the project's Legacy data tab is. */
export function legacyDataHref(projectId: string): string {
	return projectHref(projectId, projectSegments.legacyData);
}

/** Where one archived table's rows are read. */
export function archivedTableHref(projectId: string, tableId: string): string {
	return `${legacyDataHref(projectId)}/${tableId}`;
}

/** Where one row of an archived table is read in full. */
export function archivedRowHref(projectId: string, tableId: string, rowNumber: number): string {
	return `${archivedTableHref(projectId, tableId)}/${rowNumber}`;
}

/** A value as a list shows it: whole when short, otherwise its start with an ellipsis saying there is more on the row's own page. */
export function valueInList(value: string | undefined): string {
	const text = value ?? '';
	if (text.length <= longestValueInList) return text;
	return `${text.slice(0, longestValueInList)}${ellipsis}`;
}

/** Where an archive's stored files are browsed by container and folder. */
export function archiveFilesHref(projectId: string, archiveId: string): string {
	return `${legacyDataHref(projectId)}/archives/${archiveId}/files`;
}

/** Where a kept SQL file written to be read, the schema or the README, is read on the page. */
export function sqlFileReadingHref(projectId: string, archiveId: string, sqlFileId: string): string {
	return `${legacyDataHref(projectId)}/archives/${archiveId}/sql/${sqlFileId}`;
}

/** Where a stored file is opened in the browser, or downloaded. */
export function storedFileHref(projectId: string, fileId: string, isDownload: boolean): string {
	const fileHref = `${legacyDataHref(projectId)}/files/${fileId}`;
	return isDownload ? `${fileHref}?download` : fileHref;
}

/** Where a kept SQL file is downloaded. */
export function sqlFileDownloadHref(projectId: string, sqlFileId: string): string {
	return `${legacyDataHref(projectId)}/sql-files/${sqlFileId}`;
}
