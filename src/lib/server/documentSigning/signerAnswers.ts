import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';
import { findDocumentVersion } from '$lib/server/projectDocuments/findDocumentVersions';
import { fingerprintOf, readVersionContent } from './versionBytes';
import { isSignersTurn } from '$lib/projectDocuments/signing/signingStanding';
import { followUpAnswer } from './answerFollowUp';
import { readSigningLink } from './signingLinkReading';
import type { SignatureGiven } from '$lib/projectDocuments/signing/validateSignatureGiven';
import { signerTable } from './signingRecords';
import { ukToday } from './signingCommands';
import { validateDeclineReason, validateSignatureGiven } from '$lib/projectDocuments/signing/validateSignatureGiven';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Where an answer came from, as the request carried it: the address and the browser. */
export type AnswerPlace = { address: string; browser: string };

export const linkNotWorking = 'This link does not work: a newer link may have been sent to you since, or it was copied only in part.';
export const notYourTurn = 'This document cannot be answered here now: it may already be signed, declined, withdrawn or expired.';

const unknownPlace = 'not given';

const placeRecorded = (text: string, longest: number) => (text === '' ? unknownPlace : text.slice(0, longest));

function placeRow({ address, browser }: AnswerPlace) {
	return { answered_from_address: placeRecorded(address, limits.longestAddress), answered_in_browser: placeRecorded(browser, limits.longestBrowser) };
}

function signatureRow(given: SignatureGiven, place: AnswerPlace, signedFingerprint: string) {
	const now = new Date().toISOString();
	const { signedName, signedPosition, signingFor } = given;
	const words = { signed_name: signedName, signed_position: signedPosition, signing_for: signingFor };
	return { signed_at: now, agreed_to_sign_electronically_at: now, signed_fingerprint: signedFingerprint, ...words, ...placeRow(place) };
}

async function turnReachedBy(supabase: SupabaseClient, token: string) {
	const reading = await readSigningLink(supabase, token);
	if (reading === null) return linkNotWorking;
	const isTheirTurn = isSignersTurn(reading.request, reading.signer, ukToday());
	return isTheirTurn ? reading : notYourTurn;
}

async function answerOnce(supabase: SupabaseClient, signerId: string, answer: Record<string, unknown>): Promise<boolean> {
	const { data, error } = await supabase.from(signerTable).update(answer).eq('id', signerId).is('signed_at', null).is('declined_at', null).select('id');
	if (error !== null) throw error;
	return data.length > 0;
}

/** A signer signs the version they were sent, by their link: their words, consent and authority checked, the evidence kept, then everything that follows. */
export async function signAsSigner(supabase: SupabaseClient, token: string, input: Record<string, unknown>, place: AnswerPlace): Promise<string | null> {
	const given = validateSignatureGiven(input);
	if (typeof given === 'string') return given;
	const reached = await turnReachedBy(supabase, token);
	if (typeof reached === 'string') return reached;
	const { request, signer } = reached;
	const version = await findDocumentVersion(supabase, request.documentId, request.versionNumber);
	if (version === null) return linkNotWorking;
	const content = await readVersionContent(supabase, version);
	const evidence = signatureRow(given, place, fingerprintOf(content.bytes));
	const isAnswered = await answerOnce(supabase, signer.id, evidence);
	if (!isAnswered) return notYourTurn;
	await followUpAnswer(supabase, request.id, signer.id);
	return null;
}

/** A signer declines by their link, with their reason; the request ends and the sender is told. */
export async function declineAsSigner(supabase: SupabaseClient, token: string, reasonGiven: unknown, place: AnswerPlace): Promise<string | null> {
	const reason = validateDeclineReason(reasonGiven);
	if (typeof reason === 'string') return reason;
	const reached = await turnReachedBy(supabase, token);
	if (typeof reached === 'string') return reached;
	const { request, signer } = reached;
	const answer = { declined_at: new Date().toISOString(), decline_reason: reason.reason, ...placeRow(place) };
	const isAnswered = await answerOnce(supabase, signer.id, answer);
	if (!isAnswered) return notYourTurn;
	await followUpAnswer(supabase, request.id, signer.id);
	return null;
}
