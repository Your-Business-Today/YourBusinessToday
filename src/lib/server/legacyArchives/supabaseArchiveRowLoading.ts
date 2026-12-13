import type { SupabaseClient } from '@supabase/supabase-js';
import { archiveFolder, legacyArchiveBucket } from './legacyArchiveBucket';
import { archiveTableColumns, parseArchiveTable } from './archiveTableRecord';
import type { ArchiveRowLoadingStore } from './archiveRowLoadingStore';

/** The rows of an archive's tables loaded from their CSVs in the private bucket, through the function only the server may run. */
export function archiveRowLoadingStoreFor(supabase: SupabaseClient): ArchiveRowLoadingStore {
	return {
		readTablesWaitingForRows: async (archive) => {
			const { data, error } = await supabase
				.from('legacy_archive_tables')
				.select(archiveTableColumns)
				.eq('archive_id', archive.id)
				.not('arrived_at', 'is', null)
				.is('rows_loaded_at', null)
				.order('table_name');
			if (error !== null) throw error;
			return (data ?? []).map(parseArchiveTable);
		},
		readTableCsv: async (archive, table) => {
			const { data, error } = await supabase.storage.from(legacyArchiveBucket).download(`${archiveFolder(archive)}/pieces/${table.id}`);
			if (error !== null) throw error;
			return data.text();
		},
		loadBatch: async (table, batch) => {
			const given = { archive_table: table.id, first_row_number: batch.firstRowNumber, batch: batch.rows, is_last: batch.isLast };
			const { data, error } = await supabase.rpc('load_legacy_archive_rows', given);
			if (error !== null) throw error;
			return Number(data);
		}
	};
}
