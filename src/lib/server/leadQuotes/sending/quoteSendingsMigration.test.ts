import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { quoteSendingTable } from './quoteSendingRecords';

const migration = readFileSync('migrations/0366_quotes_sent_for_acceptance.sql', 'utf8');

describe('migration 0366, a version of a quote sent to be accepted', () => {
	it('keeps one sending for each version, by one request to sign', () => {
		expect(migration).toContain(`create table if not exists public.${quoteSendingTable}`);
		expect(migration).toContain('lead_quote_id uuid primary key references public.lead_quotes (id)');
		expect(migration).toContain('signing_request_id uuid not null unique references public.document_signing_requests (id)');
	});

	it('lets members who quote for the company read it, and nobody but the server write it', () => {
		expect(migration).toContain('public.can_quote_for_client(quote.client_id)');
		expect(migration).toContain('for select using');
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
	});

	it('only creates: it alters no table that exists, removes nothing and gives up on a lock in seconds', () => {
		expect(migration).not.toMatch(/\balter table public\.(?!lead_quote_sendings)/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b|\bdelete from\b|\bupdate public\./);
		expect(migration).toContain("set local lock_timeout = '5s';");
	});
});
