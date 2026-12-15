import { organisationConnectorLimits as limits, type OrganisationConnector } from '$lib/data/organisationConnectors';
import { fieldsOf, isRefused, readRequiredText } from '$lib/server/filing/filedText';
import { readEach } from '$lib/server/workflowMap/readEachOnMap';
import type { Refusal } from '$lib/server/portal/portalFormReading';
import type { SupabaseClient } from '@supabase/supabase-js';

const connectorList = { most: limits.mostRecordedAtOnce, field: 'connectors', label: 'Connector' };

/** Reads the connectors a call gives, every value checked against its column, each name given once and at least one given. */
export function validateConnectorsFound(value: unknown): OrganisationConnector[] | Refusal {
	const connectors = readEach(value, connectorList, readConnector);
	if (isRefused(connectors)) return connectors;
	if (connectors.length === 0) return { refusal: 'connectors is missing: give each connector found with what it holds.' };
	const names = connectors.map((connector) => connector.name.toLowerCase());
	const repeated = connectors.find((_connector, index) => names.indexOf(names[index]) !== index);
	if (repeated !== undefined) return { refusal: `Connector "${repeated.name}" is given twice: give each connector once.` };
	return connectors;
}

function readConnector(candidate: unknown, label: string): OrganisationConnector | Refusal {
	const fields = fieldsOf(candidate);
	const name = readRequiredText(fields.name, { field: `${label} name`, limit: limits.longestName });
	if (isRefused(name)) return name;
	const holds = readRequiredText(fields.holds, { field: `${label} holds`, limit: limits.longestHolds });
	if (isRefused(holds)) return holds;
	return { name, holds };
}

/** Who records the connectors, and for which organisation. */
export type ConnectorRecorder = { organisationId: string; accountId: string };

/** Keeps each connector given under its name, the sentence on what it holds replacing an earlier one; how many were kept, or why none was. */
export async function recordConnectorsFound(supabase: SupabaseClient, recorder: ConnectorRecorder, given: unknown): Promise<number | Refusal> {
	const connectors = validateConnectorsFound(given);
	if (isRefused(connectors)) return connectors;
	const recordedAt = new Date().toISOString();
	const rows = connectors.map(({ name, holds }) => ({ organisation_id: recorder.organisationId, name, holds, recorded_by: recorder.accountId, recorded_at: recordedAt }));
	const { error } = await supabase.from('organisation_connectors').upsert(rows, { onConflict: 'organisation_id,name' });
	if (error) throw error;
	return connectors.length;
}
