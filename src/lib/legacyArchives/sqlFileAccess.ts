import { administratorsOnlySqlFile, type KeptSqlFileName } from './legacyArchiveLimits';

/** Whether this person may download a kept SQL file: the database backup holds the values the CSVs leave empty, so only an administrator. */
export function mayDownloadSqlFile(fileName: KeptSqlFileName, isAdmin: boolean): boolean {
	return isAdmin || fileName !== administratorsOnlySqlFile;
}

/** Whether a kept SQL file is written to be read on the page, as the schema and the README are. */
export function isReadOnThePage(fileName: KeptSqlFileName): boolean {
	return fileName !== administratorsOnlySqlFile;
}
