import { readText } from '../actionTypes';
import { documentAdded } from '$lib/components/staff/staffWords';
import { grantStaffDocument } from '$lib/server/staff/grantStaffDocument';
import { recordStaffDocument } from '$lib/server/staff/recordStaffDocument';
import { staffDocumentLink } from '$lib/server/staff/staffDocumentLink';
import { fetchLinkLifetimeMinutes } from '$lib/server/storage/signFetchLink';
import { keeperOf } from './staffRuns';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

type Input = Record<string, unknown>;

export async function grantDocumentUpload(caller: McpCaller, input: Input, organisation: Organisation) {
	const grant = await grantStaffDocument(caller.supabase, keeperOf(caller, organisation), readText(input, 'staffMemberId'), input);
	if ('refusal' in grant) return grant.refusal;
	return `Send the file to ${grant.uploadUrl}, then call record_staff_document with documentId ${grant.documentId}.`;
}

export async function keepArrivedDocument(caller: McpCaller, input: Input, organisation: Organisation) {
	const keeper = keeperOf(caller, organisation);
	const refusal = await recordStaffDocument(caller.supabase, keeper, readText(input, 'staffMemberId'), readText(input, 'documentId'));
	return refusal ?? documentAdded;
}

export async function fetchStaffDocument(caller: McpCaller, input: Input, organisation: Organisation) {
	const keeper = keeperOf(caller, organisation);
	const fetched = await staffDocumentLink(caller.supabase, keeper, readText(input, 'staffMemberId'), readText(input, 'documentId'));
	if ('refusal' in fetched) return fetched.refusal;
	return `Fetch it within ${fetchLinkLifetimeMinutes} minutes: ${fetched.link}`;
}
