import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { workflowMapLimits as limits } from '$lib/data/workflowMap/workflowMapLimits';

const migration = readFileSync('migrations/0461_workflow_map_workflows.sql', 'utf8');

describe('migration 0461, the workflows a map names, and the limits the connector checks', () => {
	it('holds the same lengths and counts on a workflow', () => {
		expect(migration).toContain(`char_length(workflow_key) between 1 and ${limits.keyLength}`);
		expect(migration).toContain(`position between 1 and ${limits.mostWorkflows}`);
		expect(migration).toContain(`char_length(name) between 1 and ${limits.nameLength}`);
		expect(migration).toContain(`char_length(started_by) between 1 and ${limits.startedByLength}`);
		expect(migration).toContain(`char_length(outcome) between 1 and ${limits.outcomeLength}`);
		expect(migration).toContain(`cardinality(station_keys) between 1 and ${limits.mostStationsInAWorkflow}`);
		expect(migration).toContain(`workflow_map_words_fit(station_keys, ${limits.keyLength},`);
	});

	it('files the workflows in the map\'s own transaction and refuses a station the version does not hold', () => {
		expect(migration).toContain('new_version_number := public.file_workflow_map(target_organisation, recorder, map);');
		expect(migration).toContain("raise exception 'A workflow names station %, which the map does not hold'");
	});

	it('keeps workflows to the server, as the rest of the map is, and changes nothing already filed', () => {
		expect(migration).toContain('alter table public.workflow_map_workflows enable row level security;');
		expect(migration).not.toMatch(/create policy/);
		expect(migration).toContain('revoke execute on function public.file_workflow_map_with_workflows(uuid, uuid, jsonb) from public, anon, authenticated;');
		expect(migration).not.toMatch(/\b(drop|truncate)\b|\bdelete from\b|\bupdate public\b/i);
	});
});
