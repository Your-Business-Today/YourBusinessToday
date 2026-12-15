import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { workflowMapLimits as limits } from '$lib/data/workflowMap/workflowMapLimits';

const migration = readFileSync('migrations/0462_goal_workflow_key.sql', 'utf8');

describe('migration 0462, the workflow a service goal delivers', () => {
	it('adds the key with the length and shape a workflow key has, and changes no goal already there', () => {
		expect(migration).toContain('add column if not exists workflow_key text;');
		expect(migration).toContain(`char_length(workflow_key) between 1 and ${limits.keyLength}`);
		expect(migration).toContain("workflow_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$'");
		expect(migration).not.toMatch(/\b(drop|truncate)\b|\bdelete from\b|\bupdate public\b/i);
	});
});
