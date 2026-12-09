import type { SupabaseClient } from '@supabase/supabase-js';
import { brandFilesSection } from '$lib/brand/files/brandFileSlots';
import { documentTable } from '$lib/server/projectDocuments/projectDocumentFiles';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { ownerColumnOf, type DocumentOwner } from '$lib/projectDocuments/documentOwner';
import { parseKeptDocument, projectDocumentColumns } from '$lib/server/projectDocuments/projectDocumentRecord';
import type { BrandFile } from '$lib/brand/files/brandFile';

const brandFileColumns = `${projectDocumentColumns}, brand_slot, width_pixels, height_pixels`;

/** The owner's kept documents filed under Brand; before migration 0335 runs, none says which brand file it is. */
export async function readBrandFiles(supabase: SupabaseClient, owner: DocumentOwner): Promise<BrandFile[]> {
	const placed = await readFiled(supabase, owner, brandFileColumns);
	if (placed !== null) return placed.map(parseBrandFile);
	const unplaced = (await readFiled(supabase, owner, projectDocumentColumns)) ?? [];
	return unplaced.map(parseBrandFile);
}

async function readFiled(supabase: SupabaseClient, owner: DocumentOwner, columns: string): Promise<Record<string, unknown>[] | null> {
	const { data, error } = await supabase
		.from(documentTable)
		.select(columns)
		.eq(ownerColumnOf(owner), owner.id)
		.eq('section', brandFilesSection)
		.not('recorded_at', 'is', null)
		.order('position', { ascending: true })
		.order('title', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return (data ?? []) as unknown as Record<string, unknown>[];
}

function parseBrandFile(row: Record<string, unknown>): BrandFile {
	return {
		...parseKeptDocument(row),
		brandSlot: (row.brand_slot as string | null) ?? null,
		widthPixels: (row.width_pixels as number | null) ?? null,
		heightPixels: (row.height_pixels as number | null) ?? null
	};
}
