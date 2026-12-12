import type { MissingDetail } from '$lib/data/privacyNotice/missingDetail';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';

export const privacyNoticeTitle = 'Privacy notice';
export const recordKindsTitle = 'The kinds of record we keep';
export const recordKindsSaved = 'Saved the kinds of record kept. The notice below is filled from them.';
export const noMissingDetails = 'Nothing missing: every detail the notice needs is held.';
export const missingDetailsTitle = 'Missing from the notice';
export const noModelWords = 'The notice is filled from what is held: no AI writes it, and nothing is guessed.';

export function privacyNoticeIntroduction(organisationName: string): string {
	return `${organisationName}'s privacy notice, filled from its details and the kinds of personal data record it keeps. ${noModelWords}`;
}

export function keepVersionLabel(document: KeptDocument | null): string {
	if (document === null) return 'Keep as version 1';
	return `Keep as version ${document.versionNumber + 1}`;
}

export function versionKeptWords(versionNumber: number): string {
	return `Kept as version ${versionNumber} of the privacy notice document.`;
}

export function missingDetailWords(detail: MissingDetail): string {
	return `${detail.label}: add it on ${detail.place}.`;
}
