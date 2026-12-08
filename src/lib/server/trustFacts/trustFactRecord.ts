import type { TrustFact } from '$lib/data/trustAndSecurity/trustFact';
import { isTrustFactKey } from '$lib/data/trustAndSecurity/trustFactKeys';

export const trustFactColumns = 'key, statement, evidence_address, last_checked_on, lapses_on';

/** A row of trust_facts as the page reads it; null for a key the code no longer knows. */
export function parseTrustFactRecord(row: Record<string, unknown>): TrustFact | null {
	const key = String(row.key);
	if (!isTrustFactKey(key)) return null;
	return {
		key,
		statement: String(row.statement),
		evidenceAddress: row.evidence_address === null ? null : String(row.evidence_address),
		lastCheckedOn: String(row.last_checked_on),
		lapsesOn: row.lapses_on === null ? null : String(row.lapses_on)
	};
}

export function trustFactRow(fact: TrustFact, recordedBy: string): Record<string, unknown> {
	return {
		key: fact.key,
		statement: fact.statement,
		evidence_address: fact.evidenceAddress,
		last_checked_on: fact.lastCheckedOn,
		lapses_on: fact.lapsesOn,
		recorded_by: recordedBy,
		recorded_at: new Date().toISOString(),
		lapse_flagged_on: null
	};
}
