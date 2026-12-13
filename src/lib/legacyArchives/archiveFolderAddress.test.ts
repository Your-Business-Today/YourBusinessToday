import { describe, expect, it } from 'vitest';
import { archiveFolderAskedIn, archiveFolderHref, foldersAbove, folderPageCount } from './archiveFolderAddress';

const filesHref = '/projects/p/legacy-data/archives/a/files';

describe('the address of a folder of stored files', () => {
	it('reads the container, the folder and the page, and the containers when it names none', () => {
		expect(archiveFolderAskedIn(new URL(`https://ybt.example${filesHref}`))).toEqual({ container: '', folderPath: '', pageNumber: 1 });
		const asked = archiveFolderAskedIn(new URL(`https://ybt.example${filesHref}?container=documents&folder=jobs%2F1947&page=2`));
		expect(asked).toEqual({ container: 'documents', folderPath: 'jobs/1947', pageNumber: 2 });
		expect(archiveFolderAskedIn(new URL(`https://ybt.example${filesHref}?page=0`))).toBeNull();
	});

	it('writes the address back, and the folders above for walking up', () => {
		expect(archiveFolderHref(filesHref, 'documents', 'jobs/1947')).toBe(`${filesHref}?container=documents&folder=jobs%2F1947`);
		expect(archiveFolderHref(filesHref, '', '')).toBe(filesHref);
		expect(foldersAbove('jobs/1947')).toEqual([{ name: 'jobs', folderPath: 'jobs' }, { name: '1947', folderPath: 'jobs/1947' }]);
		expect(folderPageCount(101)).toBe(2);
	});
});
