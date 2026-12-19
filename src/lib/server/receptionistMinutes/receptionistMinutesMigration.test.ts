import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MinuteEntryKinds, receptionistMinuteLimits } from '$lib/data/receptionistMinutes/receptionistMinutes';
import { billingScheduleLineColumns } from '$lib/server/books/billingScheduleRecord';
import { tablesKeptByOrganisation } from '$lib/server/organisationExport/tablesKeptByOrganisation';
import { minuteEntriesTable, minuteEntryColumns } from './minuteEntryRecord';

const statements = readFileSync('migrations/0508_receptionist_minutes.sql', 'utf8').replace(/^--.*$/gm, '');

const secondsInAMinute = 60;

describe("migration 0508, each company's receptionist minutes", () => {
	it('holds the kinds and columns the server reads', () => {
		const kinds = Object.values(MinuteEntryKinds).map((kind) => `'${kind}'`);
		expect(statements).toContain(`check (kind in (${kinds.join(', ')}))`);
		for (const column of minuteEntryColumns.split(', ')) expect(statements).toMatch(new RegExp(`\\n\\t${column} `));
		expect(billingScheduleLineColumns).toContain('buys_receptionist_minutes');
		expect(receptionistMinuteLimits.mostMinutes).toBeLessThan(2 ** 31);
	});

	it('adds an invoice’s bundle in the step that raises it, once, to the company the customer stands for', () => {
		const raising = statements.slice(statements.indexOf('function public.raise_books_billing_schedule_invoice'));
		expect(raising).toContain('select customer.billed_organisation_id into billed_company_id');
		expect(raising).toContain("values (billed_company_id, 'bundle', bundle_minutes, target_organisation_id, raised_invoice_id);");
		expect(statements).toContain('receptionist_minute_entries_one_per_invoice');
		expect(statements).toContain('on delete cascade,\n\tcheck (');
	});

	it("takes a call's minutes rounded up, once per call, and never more than the company holds", () => {
		expect(statements).toContain(`ceil(greatest(target_call_seconds, 0) / ${secondsInAMinute}.0)`);
		expect(statements).toContain('greatest(minutes_held, 0)');
		expect(statements).toContain('receptionist_minute_entries_one_per_call');
		expect(statements).toContain('pg_advisory_xact_lock');
	});

	it('is read by the server alone, goes out with the organisation’s data, and only adds', () => {
		expect(statements).toContain(`alter table public.${minuteEntriesTable} enable row level security;`);
		expect(statements).not.toMatch(/create policy/);
		expect(tablesKeptByOrganisation).toContain(minuteEntriesTable);
		expect(statements).not.toMatch(/\bdrop (table|column)\b|\bupdate public\.receptionist/);
		expect(statements).toContain("set local lock_timeout = '10s';");
	});
});
