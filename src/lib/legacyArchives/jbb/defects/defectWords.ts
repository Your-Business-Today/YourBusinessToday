import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

const statusNames: Record<string, string> = { '0': 'Open', '1': 'In progress', '2': 'Resolved', '3': 'Verified' };
const statusTones: Record<string, BadgeTone> = { '0': 'negative', '1': 'warning', '2': 'progress', '3': 'positive' };

/** A defect's status, as its pill read it. */
export const defectStatusNameOf = (status: string): string => wordsFor(statusNames, status);

/** The colour of a defect's status pill. */
export const defectStatusToneOf = (status: string): BadgeTone => statusTones[status] ?? 'neutral';
