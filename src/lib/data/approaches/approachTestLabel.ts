/**
 * The column limits of prospect_approaches.test_round and test_version (0482), stated once for the doors, the card's
 * form and the migration. Outreach is tested in rounds, changing one thing each round, and the version names the
 * wording a round tried, such as C1 against C2.
 */
export const approachTestLimits = { firstRound: 1, lastRound: 999, longestVersion: 20 } as const;

/** The test round and version an approach email belongs to; either may be left off. */
export type ApproachTestLabel = { round: number | null; version: string | null };

export const noTestLabel: ApproachTestLabel = { round: null, version: null };

const wholeNumber = /^\d+$/;

const roundRefusal = `round must be a whole number from ${approachTestLimits.firstRound} to ${approachTestLimits.lastRound}, or left blank. Nothing was changed.`;
const versionRefusal = `version must be at most ${approachTestLimits.longestVersion} characters, or left blank. Nothing was changed.`;

function readRound(typed: string): number | null | string {
	const trimmed = typed.trim();
	if (trimmed === '') return null;
	if (!wholeNumber.test(trimmed)) return roundRefusal;
	const round = Number(trimmed);
	const isInRange = round >= approachTestLimits.firstRound && round <= approachTestLimits.lastRound;
	return isInRange ? round : roundRefusal;
}


/** The round and version as typed on the card or sent by a Claude, checked against their columns; blank clears either. */
export function validateApproachTestLabel(roundTyped: string, versionTyped: string): ApproachTestLabel | string {
	const round = readRound(roundTyped);
	if (typeof round === 'string') return round;
	const version = versionTyped.trim();
	if (version.length > approachTestLimits.longestVersion) return versionRefusal;
	return { round, version: version === '' ? null : version };
}

/** The label as a person reads it: "Round 3, C1", "Round 3", "C1", or nothing when it has neither. */
export function describeTestLabel({ round, version }: ApproachTestLabel): string {
	const roundShown = round === null ? null : `Round ${round}`;
	return [roundShown, version].filter((part): part is string => part !== null).join(', ');
}

/** True when an email carries a round, a version or both. */
export function isLabelled(label: ApproachTestLabel): boolean {
	return label.round !== null || label.version !== null;
}
