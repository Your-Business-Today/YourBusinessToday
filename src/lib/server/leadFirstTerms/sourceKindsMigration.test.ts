import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { everySourceKind, sourceKind, sourceKindWhenUnnamed } from '$lib/data/sourceKind';

const migration = readFileSync('migrations/0470_source_kinds.sql', 'utf8');
const kindsAccepted = everySourceKind.map((kind) => `'${kind}'`).join(', ');

describe('migration 0470, the kind of every source, and the kinds the connector checks', () => {
	it('accepts the same kinds on a brain source and on a map version, and no other', () => {
		expect(migration).toContain(`check (kind in (${kindsAccepted}))`);
		expect(migration).toContain(`check (source_kind in (${kindsAccepted}))`);
	});

	it('reads everything already kept as the kind the first terms hold back', () => {
		expect(migration).toContain(`add column kind text not null default '${sourceKindWhenUnnamed}'`);
		expect(migration).toContain(`add column if not exists source_kind text not null default '${sourceKindWhenUnnamed}'`);
	});

	it('marks a source that says nowhere it can be read as told, once, as the column is added', () => {
		expect(migration).toContain(`update public.business_brain_sources set kind = '${sourceKind.told}' where origin = '';`);
		expect(migration.indexOf('if not exists (')).toBeLessThan(migration.indexOf('update public.business_brain_sources'));
	});

	it('files a map version and its kind in one transaction, for the server alone, and drops nothing', () => {
		expect(migration).toContain('new_version_number := public.file_workflow_map_with_workflows(target_organisation, recorder, map);');
		expect(migration).toContain('revoke execute on function public.file_workflow_map_from_source(uuid, uuid, jsonb, text) from public, anon, authenticated;');
		expect(migration).not.toMatch(/\b(drop|truncate)\b|\bdelete from\b/i);
	});
});
