import { LegacyArchiveFileLimits, LegacyArchiveLimits } from './legacyArchiveLimits';

/** A folder of an archive as its page's address asks for it: '' as the container for the archive's containers, '' as the folder for a container's top. */
export type ArchiveFolderAsked = { container: string; folderPath: string; pageNumber: number };

const addressKeys = { container: 'container', folder: 'folder', page: 'page' } as const;
const firstPage = 1;

/** The folder the address asks for, or null when it cannot name one. */
export function archiveFolderAskedIn(address: URL): ArchiveFolderAsked | null {
	const { searchParams } = address;
	const container = searchParams.get(addressKeys.container) ?? '';
	const folderPath = searchParams.get(addressKeys.folder) ?? '';
	const pageNumber = Number(searchParams.get(addressKeys.page) ?? firstPage);
	const { longestContainer, longestFilePath } = LegacyArchiveLimits;
	const isReadable = container.length <= longestContainer && folderPath.length <= longestFilePath && Number.isInteger(pageNumber) && pageNumber >= firstPage;
	if (!isReadable) return null;
	return { container, folderPath, pageNumber };
}

/** The address of a folder of the archive, on the page of its files given. */
export function archiveFolderHref(filesHref: string, container: string, folderPath: string, pageNumber: number = firstPage): string {
	const searchParams = new URLSearchParams();
	if (container !== '') searchParams.set(addressKeys.container, container);
	if (folderPath !== '') searchParams.set(addressKeys.folder, folderPath);
	if (pageNumber !== firstPage) searchParams.set(addressKeys.page, `${pageNumber}`);
	const queryText = searchParams.toString();
	return queryText === '' ? filesHref : `${filesHref}?${queryText}`;
}

/** The folders from a container's top down to the folder given, each with its own path, for walking back up. */
export function foldersAbove(folderPath: string): { name: string; folderPath: string }[] {
	if (folderPath === '') return [];
	const names = folderPath.split('/');
	return names.map((name, place) => ({ name, folderPath: names.slice(0, place + 1).join('/') }));
}

/** How many pages a folder's files fill, never fewer than one. */
export function folderPageCount(fileCount: number): number {
	return Math.max(firstPage, Math.ceil(fileCount / LegacyArchiveFileLimits.filesPerPage));
}
