import type { SupabaseClient } from '@supabase/supabase-js';
import { activeRegisterItemsOf, countsByKind } from '$lib/legacyArchives/jbb/registers/registerItems';
import { registerKindAskedFor, registerTabsOf } from '$lib/legacyArchives/jbb/registers/registerKinds';
import { readFieldsOf } from '../progress/progressTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const companyRegisterItems = 'CompanyRegisterItems';

/** The company registers: the active rows of the register the address asks for, with the dates that mattered flagged as at the export. */
export async function loadRegisters(supabase: SupabaseClient, archive: LegacyArchive | null, url: URL) {
	const kind = registerKindAskedFor(url);
	if (archive === null) {
		const noCounts = new Map();
		return { kind, tabs: registerTabsOf(noCounts), items: null };
	}
	const rows = await readFieldsOf(supabase, archive.id, companyRegisterItems);
	const items = activeRegisterItemsOf(rows, archive.exportBuiltAt);
	return { kind, tabs: registerTabsOf(countsByKind(items)), items: items.filter(({ keptKind }) => keptKind === kind.keptKind) };
}

/** The registers page as it reads it. */
export type RegistersPage = Awaited<ReturnType<typeof loadRegisters>>;
