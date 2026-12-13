import { createHash } from 'node:crypto';
import { finishedArchive } from './legacyArchiveMemoryRows.fixture';
import { piecePath } from './legacyArchiveBucket';
import type { ArchivedFile, ArchivedSqlFile } from './archivedFileRecord';
import type { KeptSqlFileName } from '$lib/legacyArchives/legacyArchiveLimits';

/** The made-up pieces' ids, as the database gives each piece its own. */
export const memoryPieceIds = {
	survey: 'aaaaaaaa-0000-4000-8000-000000000001',
	photo: 'aaaaaaaa-0000-4000-8000-000000000002',
	site: 'aaaaaaaa-0000-4000-8000-000000000003',
	backup: 'aaaaaaaa-0000-4000-8000-000000000004',
	readme: 'aaaaaaaa-0000-4000-8000-000000000005',
	schema: 'aaaaaaaa-0000-4000-8000-000000000006'
} as const;

function fingerprintOf(text: string): string {
	return createHash('sha256').update(text).digest('hex');
}

function storedFile(id: string, container: string, filePath: string, content: string): ArchivedFile & { content: string } {
	const folderPath = filePath.includes('/') ? filePath.slice(0, filePath.lastIndexOf('/')) : '';
	const fileName = filePath.split('/').pop() ?? filePath;
	return { id, archiveId: finishedArchive.id, container, filePath, folderPath, fileName, byteCount: content.length, sha256: fingerprintOf(content), hasArrived: true, content };
}

function keptSqlFile(id: string, fileName: KeptSqlFileName, content: string): ArchivedSqlFile & { content: string } {
	return { id, archiveId: finishedArchive.id, fileName, byteCount: content.length, sha256: fingerprintOf(content), hasArrived: true, content };
}

/** The made-up export's three stored files and its SQL files, with what each holds, kept in a bucket in memory. */
export class MemoryArchiveFiles {
	files = [
		storedFile(memoryPieceIds.survey, 'documents', 'jobs/1947/survey.pdf', '%PDF survey'),
		storedFile(memoryPieceIds.photo, 'documents', 'jobs/1947/photo.jpg', 'JPEG photo'),
		storedFile(memoryPieceIds.site, 'chat-images', 'site.png', 'PNG site')
	];
	sqlFiles = [
		keptSqlFile(memoryPieceIds.backup, 'database.bacpac', 'the whole database'),
		keptSqlFile(memoryPieceIds.readme, 'README.md', '# Export 42\n\n2 tables, 3 files.'),
		keptSqlFile(memoryPieceIds.schema, 'schema.md', '# Schema\n\n- Jobs: Id int, Title nvarchar(200)')
	];

	get bucket(): Map<string, string> {
		const pieces = [...this.files, ...this.sqlFiles];
		return new Map(pieces.map((piece) => [piecePath(finishedArchive, piece.id), piece.content]));
	}

	/** What a signed link to a piece fetches: the piece's own content, read from where it is kept. */
	fetch(link: string): string | undefined {
		const path = new URL(link).pathname.replace(/^\/+/, '');
		return this.bucket.get(decodeURIComponent(path));
	}
}

/** A signed link to a piece as the memory bucket answers it. */
export function memoryLinkTo(path: string): string {
	return `https://storage.example/${encodeURIComponent(path)}`;
}

export { fingerprintOf };
