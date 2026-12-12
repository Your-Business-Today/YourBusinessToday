import { fillPrivacyNotice, type FilledPrivacyNotice } from '$lib/data/privacyNotice/fillPrivacyNotice';
import { validatePrivacyRecordKinds } from '$lib/data/privacyNotice/validatePrivacyRecordKinds';
import { documentOwnerKinds } from '$lib/projectDocuments/documentOwner';
import { keepWrittenDocument } from '$lib/server/projectDocuments/keepProjectDocument';
import { keepWrittenVersion } from '$lib/server/projectDocuments/keepDocumentVersion';
import { readDocumentMarkdown } from '$lib/server/projectDocuments/findProjectDocuments';
import { findPrivacyNoticeDocument, findPrivacyRecordKinds, keepPrivacyNoticeDocument, keepPrivacyRecordKinds } from './keptPrivacyNotice';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';
import type { PrivacyRecordKindEntry } from '$lib/data/privacyNotice/privacyRecordKinds';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The notice as it would be filled today, the kinds of record it was filled from, and the document its versions are kept on. */
export type PrivacyNoticeReading = { filled: FilledPrivacyNotice; recordKinds: PrivacyRecordKindEntry[]; document: KeptDocument | null };

export const noticeUnchanged = 'The notice filled today is the same as the version kept: nothing new to keep.';
const noticeDetails = { title: 'Privacy notice', summary: "Filled from the organisation's details and the kinds of record it keeps.", section: 'Data protection', position: 0, status: 'draft', flow: 'output' } as const;

export async function readPrivacyNotice(supabase: SupabaseClient, organisation: Organisation, today: string): Promise<PrivacyNoticeReading> {
	const [recordKinds, document] = await Promise.all([findPrivacyRecordKinds(supabase, organisation.id), findPrivacyNoticeDocument(supabase, organisation.id)]);
	return { filled: fillPrivacyNotice(organisation, recordKinds, today), recordKinds, document };
}

/** Saves what the organisation says of each kind of record it keeps; a refusal names the kind and field. */
export async function setPrivacyRecordKinds(supabase: SupabaseClient, organisationId: string, accountId: string, given: unknown): Promise<PrivacyRecordKindEntry[] | string> {
	const entries = validatePrivacyRecordKinds(given);
	if (typeof entries === 'string') return entries;
	await keepPrivacyRecordKinds(supabase, organisationId, entries, accountId);
	return entries;
}

/** Keeps the notice as filled today as the next version of its document, the first making the document; an unchanged notice is not kept twice. */
export async function keepPrivacyNoticeVersion(supabase: SupabaseClient, organisation: Organisation, accountId: string, today: string): Promise<KeptVersion | string> {
	const { filled, document } = await readPrivacyNotice(supabase, organisation, today);
	if (document === null) return keepFirstVersion(supabase, organisation.id, accountId, filled.markdown);
	const current = await readDocumentMarkdown(supabase, document);
	if (withoutUpdatedDay(current) === withoutUpdatedDay(filled.markdown)) return noticeUnchanged;
	return { documentId: document.id, versionNumber: await keepWrittenVersion(supabase, document, accountId, filled.markdown) };
}

/** A version kept: the document and the number it is kept under. */
export type KeptVersion = { documentId: string; versionNumber: number };

const firstVersion = 1;

async function keepFirstVersion(supabase: SupabaseClient, organisationId: string, accountId: string, markdown: string): Promise<KeptVersion> {
	const adder = { owner: { kind: documentOwnerKinds.organisation, id: organisationId }, accountId };
	const documentId = await keepWrittenDocument(supabase, adder, noticeDetails, markdown);
	await keepPrivacyNoticeDocument(supabase, organisationId, documentId);
	return { documentId, versionNumber: firstVersion };
}

const updatedDayLine = /^How we use personal data\. Last updated .*$/m;

function withoutUpdatedDay(markdown: string): string {
	return markdown.replace(updatedDayLine, '');
}
