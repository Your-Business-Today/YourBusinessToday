import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';

const migration = readFileSync('migrations/0357_document_signatures.sql', 'utf8');

describe('migration 0357, a signature and its evidence', () => {
	it('holds the same limits as the signing rules', () => {
		expect(migration).toContain(`char_length(signed_name) between 1 and ${limits.longestSignedName}`);
		expect(migration).toContain(`char_length(signed_position) between 1 and ${limits.longestSignedPosition}`);
		expect(migration).toContain(`char_length(signing_for) between 1 and ${limits.longestSigningFor}`);
		expect(migration).toContain(`char_length(answered_from_address) between 1 and ${limits.longestAddress}`);
		expect(migration).toContain(`char_length(answered_in_browser) between 1 and ${limits.longestBrowser}`);
		expect(migration).toContain(`signed_fingerprint ~ '^[0-9a-f]{${limits.fingerprintLength}}$'`);
	});

	it('refuses any change to a signature once given', () => {
		expect(migration).toContain('before update on public.document_signers');
		expect(migration).toContain('cannot be changed');
	});

	it('only adds', () => {
		expect(migration).not.toMatch(/\balter table public\.(?!document_sign)/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b/);
		expect(migration).not.toMatch(/\bdelete from\b|\bupdate public\./);
	});
});
