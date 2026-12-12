import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { quoteInvoicingTable, quoteScheduleTable } from './quoteInvoicingRecords';

const migration = readFileSync('migrations/0367_accepted_quotes_raise_billing.sql', 'utf8');

describe('migration 0367, what an accepted quote raises', () => {
	it('lets a version raise its billing once, and keeps each schedule it set up once', () => {
		expect(migration).toContain(`create table if not exists public.${quoteInvoicingTable}`);
		expect(migration).toContain('lead_quote_id uuid not null unique references public.lead_quotes (id)');
		expect(migration).toContain(`create table if not exists public.${quoteScheduleTable}`);
		expect(migration).toContain('billing_schedule_id uuid not null unique references public.books_billing_schedules (id)');
	});

	it('lets members who use Sales or Books read it, and nobody but the server write it', () => {
		expect(migration).toContain("public.can_use_organisation_module(organisation_id, 'sales')");
		expect(migration).toContain("public.can_use_organisation_module(organisation_id, 'books')");
		expect(migration).not.toMatch(/for (insert|update|delete|all)\b/);
	});

	it('only creates: it alters no table that exists, removes nothing and gives up on a lock in seconds', () => {
		expect(migration).not.toMatch(/\balter table public\.(?!lead_quote_)/);
		expect(migration).not.toMatch(/\bdrop (table|column)\b|\bdelete from\b|\bupdate public\./);
		expect(migration).toContain("set local lock_timeout = '5s';");
	});
});
