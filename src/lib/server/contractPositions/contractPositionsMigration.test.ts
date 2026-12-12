import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contractPositionLimits as limits } from '$lib/data/contractPositionRules';

const migration = readFileSync('migrations/0356_contract_positions.sql', 'utf8');

describe('migration 0356, a company keeps its own contract positions', () => {
	it('holds the same limits as the position rules', () => {
		expect(migration).toContain(`position between 1 and ${limits.mostPositions}`);
		expect(migration).toContain(`char_length(topic) between 1 and ${limits.longestTopic}`);
		expect(migration).toContain(`char_length(stance) between 1 and ${limits.longestStance}`);
		expect(migration).toContain(`char_length(fallback) between 1 and ${limits.longestFallback}`);
		expect(migration).toContain(`char_length(reviewed_with) between 1 and ${limits.longestReviewedWith}`);
	});

	it('only adds', () => {
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).toContain('add column if not exists positions_used');
	});
});
