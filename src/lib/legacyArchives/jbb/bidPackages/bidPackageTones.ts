import type { BadgeTone } from '$lib/components/site/badgeTones';
import { notRecorded, type ApproachKind } from './bidPackageApproaches';

/** The colour of an approach's pill: the full tender pack stands out, an informal word or enquiry is in progress, none recorded is neutral. */
export function approachToneOf(kind: ApproachKind): BadgeTone {
	if (kind.isFullInvitation) return 'positive';
	if (kind.name === notRecorded) return 'neutral';
	return 'progress';
}
