import type { MadeUpRow } from '../standIn/madeUpData';

export const madeUpSchemaFileId = '99999999-9999-4999-8999-000000000372';

const arrivedAt = '2026-12-03T15:20:00Z';
const fingerprint = (digit: string) => digit.repeat(64);

function storedFile(archiveId: string, place: number, container: string, filePath: string, byteCount: number): MadeUpRow {
	const folderPath = filePath.includes('/') ? filePath.slice(0, filePath.lastIndexOf('/')) : '';
	const id = `99999999-9999-4999-8999-00000000040${place}`;
	return { id, archive_id: archiveId, container, file_path: filePath, folder_path: folderPath, byte_count: byteCount, sha256: fingerprint(`${place}`), arrived_at: arrivedAt };
}

function keptSqlFile(archiveId: string, id: string, fileName: string, byteCount: number, digit: string): MadeUpRow {
	return { id, archive_id: archiveId, file_name: fileName, byte_count: byteCount, sha256: fingerprint(digit), arrived_at: arrivedAt };
}

/** The made-up archive's three stored files, their containers and folders, and its kept SQL files, as their tables and views answer them. */
export function archiveFileTables(archiveId: string): Record<string, MadeUpRow[]> {
	return {
		legacy_archive_files: [
			storedFile(archiveId, 1, 'documents', 'jobs/1947/survey.pdf', 2048),
			storedFile(archiveId, 2, 'documents', 'jobs/1947/photo.jpg', 4096),
			storedFile(archiveId, 3, 'chat-images', 'site.png', 512)
		],
		legacy_archive_containers: [
			{ archive_id: archiveId, container: 'chat-images', file_count: 1 },
			{ archive_id: archiveId, container: 'documents', file_count: 2 }
		],
		legacy_archive_folders: [
			{ archive_id: archiveId, container: 'documents', folder_path: 'jobs', parent_path: '', folder_name: 'jobs' },
			{ archive_id: archiveId, container: 'documents', folder_path: 'jobs/1947', parent_path: 'jobs', folder_name: '1947' }
		],
		legacy_archive_sql_files: [
			keptSqlFile(archiveId, '99999999-9999-4999-8999-000000000501', 'README.md', 200, '1'),
			keptSqlFile(archiveId, '99999999-9999-4999-8999-000000000502', 'database.bacpac', 98_566_144, 'f'),
			keptSqlFile(archiveId, madeUpSchemaFileId, 'schema.md', 300, '0')
		]
	};
}

/** The made-up schema as it is kept in the archive's bucket. */
export function archiveStoredTexts(projectId: string, archiveId: string): Record<string, string> {
	const schemaPath = `legacy-archives/${projectId}/${archiveId}/pieces/${madeUpSchemaFileId}`;
	return { [schemaPath]: '# Schema\n\n- **Jobs**: Title nvarchar(200), Client nvarchar(120), Survey nvarchar(400)' };
}
