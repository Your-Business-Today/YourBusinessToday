import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { clientEventLabels } from '$lib/data/clientEventLabels';

const migration = readFileSync('migrations/0299_website_pitch_events.sql', 'utf8');
const kindsBefore = readFileSync('migrations/0261_client_renamed_event.sql', 'utf8');
const pitchKinds = ['pitch_sample_built', 'pitch_sample_sent', 'pitch_meeting_booked'];

function kindsListedIn(sql: string): string[] {
	const listing = sql.slice(sql.indexOf('client_events_kind_check\n\tcheck (kind in ('));
	const closing = listing.indexOf('))');
	return [...listing.slice(0, closing).matchAll(/'([a-z_]+)'/g)].map((match) => match[1]);
}

describe('migration 0299, the sample-site pitch told on a lead history', () => {
	it('keeps every kind of client event 0261 allowed, adds the pitch steps, and names every kind the site labels', () => {
		const kinds = kindsListedIn(migration);
		expect(kinds).toEqual([...kindsListedIn(kindsBefore), ...pitchKinds]);
		expect(new Set(kinds)).toEqual(new Set(Object.keys(clientEventLabels)));
	});

	it('gives up in seconds and only puts the check back', () => {
		expect(migration).toContain("set local lock_timeout = '5s';");
		expect(migration).not.toMatch(/\b(update|delete from|insert into)\b/);
	});
});
