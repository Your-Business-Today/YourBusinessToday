import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

/** The kind the portal gave a photograph, by the number its export gives. */
export const photoKind = '0';

const regimeNames: Record<string, string> = { '0': 'Local authority', '1': 'Registered approver (private)' };
const caseStatusNames: Record<string, string> = {
	'0': 'Notice submitted',
	'1': 'In force',
	'2': 'Completion requested',
	'3': 'Completion certified',
	'4': 'Lapsed'
};
const caseStatusTones: Record<string, BadgeTone> = { '0': 'progress', '1': 'progress', '2': 'warning', '3': 'positive', '4': 'negative' };
const inspectionStatusNames: Record<string, string> = {
	'0': 'Planned',
	'1': 'Booked',
	'2': 'Inspected',
	'3': 'Passed',
	'4': 'Actions required',
	'5': 'Closed'
};
const inspectionStatusTones: Record<string, BadgeTone> = { '1': 'progress', '2': 'progress', '3': 'positive', '4': 'negative' };
const kindNames: Record<string, string> = {
	'0': 'Photo',
	'1': 'Site inspection report',
	'2': 'Notice / application',
	'3': 'Acknowledgement',
	'4': 'Decision notice',
	'5': 'Planning permission',
	'6': 'Completion certificate',
	'7': 'Other',
	'8': 'Compliance certificate',
	'9': 'Completion notice',
	'10': 'Specification'
};
const sourceWords: Record<string, string> = { '0': 'uploaded', '1': 'from the linked email,', '2': 'from SharePoint,' };

/** The building control regime a case was under. */
export const regimeNameOf = (regime: string): string => wordsFor(regimeNames, regime);

/** A case's status, as its pill read it. */
export const caseStatusNameOf = (status: string): string => wordsFor(caseStatusNames, status);

/** The colour of a case's status pill. */
export const caseStatusToneOf = (status: string): BadgeTone => caseStatusTones[status] ?? 'neutral';

/** An inspection stage's status, as its pill read it. */
export const inspectionStatusNameOf = (status: string): string => wordsFor(inspectionStatusNames, status);

/** The colour of an inspection stage's status pill. */
export const inspectionStatusToneOf = (status: string): BadgeTone => inspectionStatusTones[status] ?? 'neutral';

/** What kind of file the portal said an attachment was. */
export const fileKindNameOf = (kind: string): string => wordsFor(kindNames, kind);

/** How an attachment reached the case, as its row said it. */
export const fileSourceWordsOf = (source: string): string => wordsFor(sourceWords, source);
