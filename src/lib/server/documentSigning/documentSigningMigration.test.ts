import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { documentSigningLimits as limits, everySigningOrder } from '$lib/data/documentSigningRules';

const migration = readFileSync('migrations/0353_document_signing.sql', 'utf8');

describe('migration 0353, a document sent to be signed', () => {
	it('holds the same limits as the signing rules', () => {
		expect(migration).toContain(`check (signing_order in (${everySigningOrder.map((order) => `'${order}'`).join(', ')}))`);
		expect(migration).toContain(`char_length(message) between 1 and ${limits.longestMessage}`);
		expect(migration).toContain(`position between 1 and ${limits.mostSigners}`);
		expect(migration).toContain(`char_length(name) between 1 and ${limits.longestSignerName}`);
		expect(migration).toContain(`char_length(email) between 3 and ${limits.longestEmail}`);
		expect(migration).toContain(`char_length(decline_reason) between 1 and ${limits.longestDeclineReason}`);
		expect(migration).toContain(`reminder_count between 0 and ${limits.mostReminders}`);
	});

	it('keeps only the hash of a link, never the link', () => {
		expect(migration).toContain('link_token_hash text unique');
		expect(migration).not.toMatch(/\blink_token\b(?!_hash)/);
	});

	it('only adds', () => {
		expect(migration).not.toMatch(/\balter table public\.(?!document_sign)/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).not.toMatch(/\bdelete from\b|\bupdate public\./);
	});
});
