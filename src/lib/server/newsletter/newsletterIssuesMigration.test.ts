import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { newsletterIssueLimits } from '$lib/data/newsletter/newsletterIssueRules';

const migration = readFileSync('migrations/0307_newsletter_issues.sql', 'utf8');
const statements = migration.replace(/--.*$/gm, '');
const destructiveStatement = /\b(?:drop table|drop column|delete from|truncate|alter column|rename|drop constraint)\b/i;

describe('the migration that turns the sign-ups into a mailing list and keeps the issues', () => {
	it('gives every sign-up its own unsubscribe token and a place to record leaving, safe to run twice', () => {
		expect(statements).toContain('add column if not exists unsubscribe_token uuid not null default gen_random_uuid()');
		expect(statements).toContain('add column if not exists unsubscribed_at timestamptz');
		expect(statements).toContain('add column if not exists consent_wording text');
	});

	it('holds an issue to the limits the connector checks', () => {
		expect(statements).toContain(`char_length(subject) between 1 and ${newsletterIssueLimits.longestSubject}`);
		expect(statements).toContain(`char_length(preview_text) <= ${newsletterIssueLimits.longestPreview}`);
		expect(statements).toContain(`char_length(body) between 1 and ${newsletterIssueLimits.longestBody}`);
	});

	it('records each address an issue went to once', () => {
		expect(statements).toContain('primary key (issue_id, sign_up_id)');
	});

	it('deletes, drops and rewrites nothing', () => {
		expect(statements).not.toMatch(destructiveStatement);
	});
});
