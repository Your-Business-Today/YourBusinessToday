import type { PortalProviders } from '$lib/data/trustAndSecurity/portalProviders';

export const portalProvidersColumns = 'project_id, statement, evidence_address, last_checked_on, lapses_on';

/** A row of portal_providers as the page reads it. */
export function parsePortalProvidersRecord(row: Record<string, unknown>): PortalProviders {
	return {
		projectId: String(row.project_id),
		statement: String(row.statement),
		evidenceAddress: row.evidence_address === null ? null : String(row.evidence_address),
		lastCheckedOn: String(row.last_checked_on),
		lapsesOn: row.lapses_on === null ? null : String(row.lapses_on)
	};
}

export function portalProvidersRow(providers: PortalProviders, recordedBy: string): Record<string, unknown> {
	return {
		project_id: providers.projectId,
		statement: providers.statement,
		evidence_address: providers.evidenceAddress,
		last_checked_on: providers.lastCheckedOn,
		lapses_on: providers.lapsesOn,
		recorded_by: recordedBy,
		recorded_at: new Date().toISOString(),
		lapse_flagged_on: null
	};
}
