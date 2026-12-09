import { brandFileStandingsOf, otherDocumentsOf, type BrandFileStandings } from '$lib/brand/files/brandFileStandings';
import { readBrandFiles } from './readBrandFiles';
import type { BrandFile } from '$lib/brand/files/brandFile';
import type { DocumentOwner } from '$lib/projectDocuments/documentOwner';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A holder's brand files as its page shows them: slot by slot, its own documents, and the other documents it falls back to. */
export type BrandFilesPage = BrandFileStandings & { ownFiles: BrandFile[]; fallbackDocuments: BrandFile[] };

/** The owner's brand files over those of the owner it falls back to, when it has one. */
export async function loadBrandFileStandings(supabase: SupabaseClient, owner: DocumentOwner, fallbackOwner: DocumentOwner | null): Promise<BrandFilesPage> {
	const [ownFiles, fallbackFiles] = await Promise.all([
		readBrandFiles(supabase, owner),
		fallbackOwner === null ? Promise.resolve([]) : readBrandFiles(supabase, fallbackOwner)
	]);
	return { ...brandFileStandingsOf(ownFiles, fallbackFiles), ownFiles, fallbackDocuments: otherDocumentsOf(fallbackFiles) };
}
