export type StakeKind = 'refund' | 'tiedUp' | 'saving' | 'penalty' | 'risk' | 'cash' | 'none' | 'site';

export type StakeReason =
	| 'neededToClaimRefund'
	| 'tiedUpUntilReference'
	| 'alreadyRegistered'
	| 'tiedUpUntilRegistered'
	| 'proofOfTaxPaid'
	| 'keptInYourAccount'
	| 'setAgainstPayroll'
	| 'couldBeOwedBack'
	| 'probablyNothingOwed'
	| 'savedByClaimingCosts'
	| 'makesEverythingEasier'
	| 'readyForJanuary'
	| 'deductionsCoverTheBill'
	| 'notInYet'
	| 'penaltyAfterLateUpdates'
	| 'penaltiesIfSixMonthsLate'
	| 'dueInAdvance'
	| 'unlikelyWhileDeductionsCover'
	| 'vatFromYourPocket'
	| 'vatHmrcCouldChase'
	| 'stopsYouGettingOnSite';

export type Stake = { amount: number | null; kind: StakeKind; reason: StakeReason };

export const stakeKindOrder: Record<StakeKind, number> = {
	refund: 0,
	tiedUp: 1,
	saving: 2,
	penalty: 3,
	risk: 4,
	cash: 5,
	none: 6,
	site: 7
};

export const smallestAmountWorthShowing = 0.5;

export function stakeOf(amount: number, kind: StakeKind, reason: StakeReason): Stake {
	return { amount, kind, reason };
}

export function nothingAtStake(reason: StakeReason): Stake {
	return { amount: 0, kind: 'none', reason };
}

export const onSiteStake: Stake = { amount: null, kind: 'site', reason: 'stopsYouGettingOnSite' };

export function isWorthShowing(amount: number | null): boolean {
	return amount !== null && amount > smallestAmountWorthShowing;
}
