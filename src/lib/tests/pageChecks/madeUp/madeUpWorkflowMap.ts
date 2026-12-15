import { enquiryToInvoiceRow } from './madeUpMapWorkflows';
import { madeUpOrganisationId } from './madeUpStaffMember';
import type { MadeUpRow } from '../standIn/madeUpData';
import type { MapLine, MapStage, MapStation, StationState } from '$lib/data/workflowMap/workflowMap';

type MadeUpMap = { stage: MapStage; versionId: string; lines: MapLine[]; quoteGoesWrong: string | null };

const beforeVersionId = '57575757-5757-4757-8757-000000000001';
const afterVersionId = '57575757-5757-4757-8757-000000000002';

function station(key: string, name: string, place: { doneIn: string; state: StationState }): MapStation {
	const words = { takesIn: [], produces: [], takesInThings: [], producesThings: [] };
	return { key, name, summary: `${name} for each job.`, isOutput: false, productId: null, ...place, ...words };
}

function linesWith(quote: MapStation, invoice: MapStation): MapLine[] {
	const enquiry = station('take-enquiry', 'Take the enquiry', { doneIn: 'Shared inbox', state: 'elsewhere' });
	const accept = station('accept-quote', 'Accept the quote', { doneIn: 'Email', state: 'elsewhere' });
	return [
		{ key: 'office', name: 'Office', kind: 'role', stations: [enquiry, quote, invoice] },
		{ key: 'customer', name: 'Customer', kind: 'outside_party', stations: [accept] }
	];
}

const before: MadeUpMap = {
	stage: 'before',
	versionId: beforeVersionId,
	quoteGoesWrong: 'Sent as a PDF and chased by phone.',
	lines: linesWith(
		station('write-quote', 'Write the quote', { doneIn: 'Spreadsheet', state: 'elsewhere' }),
		station('raise-invoice', 'Raise the invoice', { doneIn: 'Accounts package', state: 'elsewhere' })
	)
};

/** The AI-first map: invoicing already live in the portal, quoting planned for it and so still done as the Before has it. */
const after: MadeUpMap = {
	stage: 'after',
	versionId: afterVersionId,
	quoteGoesWrong: null,
	lines: linesWith(
		station('write-quote', 'Write the quote', { doneIn: 'Harbour Lane Portal', state: 'planned' }),
		station('raise-invoice', 'Raise the invoice', { doneIn: 'Harbour Lane Portal', state: 'ours' })
	)
};

function idOf(versionId: string, key: string): string {
	return `${versionId}:${key}`;
}

function rowsOf({ stage, versionId, lines, quoteGoesWrong }: MadeUpMap, organisationId: string): Record<string, MadeUpRow[]> {
	const version = { id: versionId, organisation_id: organisationId, stage, version_number: 1, recorded_at: '2026-12-10T09:00:00Z', source_kind: 'told' };
	const lineRows = lines.map((line, position) => ({ id: idOf(versionId, line.key), version_id: versionId, line_key: line.key, name: line.name, kind: line.kind, position }));
	const stationRows = lines.flatMap((line) => line.stations.map((placed, position) => stationRow(versionId, line.key, placed, position)));
	const handover = {
		version_id: versionId,
		from_station_id: idOf(versionId, 'write-quote'),
		to_station_id: idOf(versionId, 'accept-quote'),
		handed_over: 'The quote',
		goes_wrong: quoteGoesWrong,
		position: 0
	};
	const arrival = { version_id: versionId, station_id: idOf(versionId, 'take-enquiry'), what_arrives: 'An enquiry', arrives_from: 'a customer', position: 0 };
	return {
		workflow_map_versions: [version],
		workflow_map_lines: lineRows,
		workflow_map_stations: stationRows,
		workflow_map_handovers: [handover],
		workflow_map_arrivals: [arrival],
		workflow_map_workflows: [enquiryToInvoiceRow(versionId)]
	};
}

function stationRow(versionId: string, lineKey: string, placed: MapStation, position: number): MadeUpRow {
	return {
		id: idOf(versionId, placed.key),
		version_id: versionId,
		line_id: idOf(versionId, lineKey),
		station_key: placed.key,
		name: placed.name,
		summary: placed.summary,
		takes_in: placed.takesIn,
		produces: placed.produces,
		done_in: placed.doneIn,
		is_output: placed.isOutput,
		state: placed.state,
		product_id: placed.productId,
		takes_in_things: placed.takesInThings,
		produces_things: placed.producesThings,
		position
	};
}

/** The tables of a Before and an AI-first map filed for an organisation, quoting still only planned for the portal. */
export function workflowMapTables(organisationId: string = madeUpOrganisationId): Record<string, MadeUpRow[]> {
	const filed = [rowsOf(before, organisationId), rowsOf(after, organisationId)];
	const tableNames = Object.keys(filed[0]);
	return Object.fromEntries(tableNames.map((name) => [name, filed.flatMap((rows) => rows[name])]));
}

export const madeUpAfterVersionId = afterVersionId;
