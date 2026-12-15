import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

/** The kind of record the portal kept on its H&S register, by the number its export gives. */
export const HsRecordKinds = { correctiveAction: '3' } as const;

/** The status a record was closed with. */
export const closedStatus = '2';

const kindNames: Record<string, string> = {
	'0': 'Observation',
	'1': 'Near miss',
	'2': 'Incident',
	'3': 'Corrective action',
	'4': 'Toolbox talk',
	'5': 'Permit'
};
const severityNames: Record<string, string> = { '0': 'Low', '1': 'Medium', '2': 'High', '3': 'Critical' };
const severityTones: Record<string, BadgeTone> = { '1': 'warning', '2': 'negative', '3': 'negative' };
const statusNames: Record<string, string> = { '0': 'Open', '1': 'In progress', '2': 'Closed' };

/** A record's kind, as the register's Kind column read it. */
export const recordKindNameOf = (kind: string): string => wordsFor(kindNames, kind);

/** A record's severity, as its pill read it. */
export const severityNameOf = (severity: string): string => wordsFor(severityNames, severity);

/** The colour of a severity's pill. */
export const severityToneOf = (severity: string): BadgeTone => severityTones[severity] ?? 'neutral';

/** A record's status, as the register read it. */
export const recordStatusNameOf = (status: string): string => wordsFor(statusNames, status);
