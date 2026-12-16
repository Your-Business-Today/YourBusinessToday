import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

const statusNames: Record<string, string> = { '0': 'Draft', '1': 'Issued', '2': 'Closed' };
const statusTones: Record<string, BadgeTone> = { '1': 'progress', '2': 'positive' };
const typeNames: Record<string, string> = { '0': 'Initial', '1': 'Routine', '2': 'Follow-up', '3': 'Final', '4': 'Other' };

const RatingBands = { veryGoodFrom: 0.95, goodFrom: 0.85, fairFrom: 0.7 } as const;
const percent = 100;
const unscored = '—';

/** An audit's rating, the band its score falls in, as the portal named it. */
export type HsAuditRating = { name: string; tone: BadgeTone };

const ratings = {
	veryGood: { name: 'Very good', tone: 'positive' },
	good: { name: 'Good', tone: 'positive' },
	fair: { name: 'Fair', tone: 'warning' },
	poor: { name: 'Poor (report required)', tone: 'negative' }
} as const satisfies Record<string, HsAuditRating>;

/** An audit's stage, as its status pill read it. */
export const auditStatusNameOf = (status: string): string => wordsFor(statusNames, status);

/** The colour of an audit's status pill. */
export const auditStatusToneOf = (status: string): BadgeTone => statusTones[status] ?? 'neutral';

/** The kind of inspection an audit was. */
export const auditTypeNameOf = (type: string): string => wordsFor(typeNames, type);

/** The band a score falls in. */
export function ratingOf(score: number): HsAuditRating {
	if (score >= RatingBands.veryGoodFrom) return ratings.veryGood;
	if (score >= RatingBands.goodFrom) return ratings.good;
	if (score >= RatingBands.fairFrom) return ratings.fair;
	return ratings.poor;
}

/** A score as the portal wrote it, "84%"; a dash for an audit not yet scored. */
export function scoreTextOf(score: number | null): string {
	if (score === null) return unscored;
	return `${Math.round(score * percent)}%`;
}
