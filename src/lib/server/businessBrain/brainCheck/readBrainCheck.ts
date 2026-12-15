import { isBrainCheckKind } from '$lib/data/brainCheck';
import { sourceKind } from '$lib/data/sourceKind';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { brainCheckCandidates } from './brainCheckCandidates';
import { keptKeyOf, type BrainCheckHeld, type CheckedPage } from './brainCheckHeld';
import { organisationOwnPages, readInScope } from '../domainScope';
import type { BrainCheckCandidate } from '$lib/data/brainCheck';
import type { SupabaseClient } from '@supabase/supabase-js';

type PageRow = { id: string; title: string; slug: string; body: string; source_id: string | null; last_checked_on: string | null; updated_at: string };

const mostPagesChecked = 2000;

/** What the brain check finds open across the organisation's own pages in use; nothing until 0460, 0463 and 0470 have run. */
export async function readBrainCheck(supabase: SupabaseClient, organisationId: string): Promise<BrainCheckCandidate[]> {
	try {
		return brainCheckCandidates(await readBrainCheckHeld(supabase, organisationId));
	} catch (failure) {
		if (isSchemaNotYetMigrated(failure)) return [];
		throw failure;
	}
}

async function readBrainCheckHeld(supabase: SupabaseClient, organisationId: string): Promise<BrainCheckHeld> {
	const [rows, toldSourceIds, kept] = await Promise.all([
		readPagesInUse(supabase, organisationId),
		readToldSourceIds(supabase, organisationId),
		readKept(supabase, organisationId)
	]);
	const pages = rows.map((row): CheckedPage => {
		const { source_id: sourceId } = row;
		return {
			pageId: row.id,
			title: row.title,
			slug: row.slug,
			body: row.body,
			hasSource: sourceId !== null,
			wasTold: sourceId !== null && toldSourceIds.has(sourceId),
			lastCheckedOn: row.last_checked_on,
			updatedAt: row.updated_at
		};
	});
	return { pages, kept, today: new Date() };
}

async function readPagesInUse(supabase: SupabaseClient, organisationId: string): Promise<PageRow[]> {
	const data = await readInScope(organisationOwnPages, (filter) =>
		supabase
			.from('business_brain_pages')
			.select('id, title, slug, body, source_id, last_checked_on, updated_at')
			.eq('organisation_id', organisationId)
			.is('retired_at', null)
			.filter(...filter)
			.order('title')
			.range(0, mostPagesChecked - 1)
	);
	return (data ?? []) as PageRow[];
}

/** The sources of the told kind: what a person said, checked against nothing. */
async function readToldSourceIds(supabase: SupabaseClient, organisationId: string): Promise<Set<string>> {
	const { data, error } = await supabase.from('business_brain_sources').select('id').eq('organisation_id', organisationId).eq('kind', sourceKind.told);
	if (error) throw error;
	return new Set((data ?? []).map((row) => row.id as string));
}

async function readKept(supabase: SupabaseClient, organisationId: string): Promise<Set<string>> {
	const { data, error } = await supabase.from('business_brain_check_keeps').select('page_id, kind').eq('organisation_id', organisationId);
	if (error) throw error;
	const rows = (data ?? []) as { page_id: string; kind: string }[];
	return new Set(rows.flatMap(({ page_id: pageId, kind }) => (isBrainCheckKind(kind) ? [keptKeyOf(pageId, kind)] : [])));
}
