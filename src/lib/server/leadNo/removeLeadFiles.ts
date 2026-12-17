import { businessBrainFilesBucket } from '$lib/server/businessBrain/businessBrainFileStorage';
import { chatFilesBucket } from '$lib/server/chat/chatFileBucket';
import { documentTable, documentVersionTable, projectDocumentBucket } from '$lib/server/projectDocuments/projectDocumentFiles';
import type { SupabaseClient } from '@supabase/supabase-js';

type StoredFiles = { bucket: string; storagePaths: string[] };

/**
 * Removes from storage every file a lead's organisation holds: what it sent to its brain, its chat files and its
 * documents. Run before the rows naming them go, so a failure leaves nothing of the lead's unnamed in storage.
 */
export async function removeLeadFiles(service: SupabaseClient, organisationId: string): Promise<void> {
	const stores = await Promise.all([
		filesIn(service, 'business_brain_files', organisationId, businessBrainFilesBucket),
		filesIn(service, 'chat_message_files', organisationId, chatFilesBucket),
		documentFilesOf(service, organisationId)
	]);
	for (const store of stores) await removeStoredFiles(service, store);
}

async function filesIn(service: SupabaseClient, table: string, organisationId: string, bucket: string): Promise<StoredFiles> {
	const { data, error } = await service.from(table).select('storage_path').eq('organisation_id', organisationId);
	if (error) throw error;
	return { bucket, storagePaths: data.map((row) => row.storage_path as string) };
}

async function documentFilesOf(service: SupabaseClient, organisationId: string): Promise<StoredFiles> {
	const { data: documents, error } = await service.from(documentTable).select('id').eq('organisation_id', organisationId);
	if (error) throw error;
	const documentIds = documents.map((document) => document.id as string);
	if (documentIds.length === 0) return { bucket: projectDocumentBucket, storagePaths: [] };
	const versions = await service.from(documentVersionTable).select('storage_path').in('document_id', documentIds);
	if (versions.error) throw versions.error;
	const storagePaths = versions.data.map((row) => row.storage_path as string | null).filter((path) => path !== null);
	return { bucket: projectDocumentBucket, storagePaths };
}

async function removeStoredFiles(service: SupabaseClient, { bucket, storagePaths }: StoredFiles): Promise<void> {
	if (storagePaths.length === 0) return;
	const { error } = await service.storage.from(bucket).remove(storagePaths);
	if (error) throw error;
}
