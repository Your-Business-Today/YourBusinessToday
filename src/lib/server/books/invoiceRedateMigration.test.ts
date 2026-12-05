import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { invoiceDateChangesTable } from './invoiceDateChanges';
import { expectOnlyAdditions, expectServerOnlyAndExported } from '$lib/server/testing/migrationExpectations';

const migration = readFileSync('migrations/0328_books_invoice_redated.sql', 'utf8');
const statements = migration.replace(/^--.*$/gm, '');
const outsideTheFunction = statements.replace(/\$\$[\s\S]*?\$\$/g, '');
const functionBody = statements.match(/\$\$([\s\S]*?)\$\$/)?.[1] ?? '';

describe('migration 0328, an issued invoice never emailed given a new date, with its history kept', () => {
	it('keeps every column the site reads, each change belonging to its invoice', () => {
		const columns = ['previous_issue_date', 'new_issue_date', 'previous_due_date', 'new_due_date', 'changed_by_account_id', 'changed_by_name', 'changed_at'];
		for (const column of columns) expect(statements).toMatch(new RegExp(`\\n\\t${column} `));
		expect(statements).toContain('references public.books_invoices (organisation_id, id) on delete cascade');
	});

	it('is read by the server alone, goes out with the organisation’s data, and only the server may move an invoice', () => {
		expectServerOnlyAndExported(statements, [invoiceDateChangesTable]);
		expect(statements).toMatch(/revoke all on function public\.redate_books_invoice\([^)]*\)\s+from public, anon, authenticated;/);
		expect(statements).toMatch(/grant execute on function public\.redate_books_invoice\([^)]*\)\s+to service_role;/);
	});

	it('moves only an issued invoice as read, unpaid, never emailed and outside a closed month, posting both journals in the step', () => {
		expect(functionBody).toContain('for update;');
		expect(functionBody).toContain("held_invoice.status is distinct from 'issued'");
		expect(functionBody).toContain('from public.books_invoice_payments');
		expect(functionBody).toContain("delivery = 'sent'");
		expect(functionBody).toContain('from public.books_month_closes');
		expect(functionBody.match(/post_books_journal_in_step/g)).toHaveLength(2);
		expect(functionBody).toContain('insert into public.books_invoice_date_changes');
	});

	it('only adds: it drops no table or column, deletes or updates no row and gives up on a lock in seconds', () => {
		expectOnlyAdditions(outsideTheFunction);
		expect(statements).toContain("set local lock_timeout = '10s';");
		expect(statements).toContain('create table if not exists public.books_invoice_date_changes');
		expect(statements).toContain('create or replace function public.redate_books_invoice(');
	});
});
