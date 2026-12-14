import { isPaidOver50Thousand, isPaidUnder20Thousand, isSelfEmployed, isVatRegistered, owesTaxBeyondDeductions } from './answerReadings';
import type { ChecklistItem } from './checklistItemTypes';
import { tradeReadyPaths } from './tradeReadyPaths';
import { isWorthShowing, nothingAtStake, stakeOf } from './checklistStakes';
import { makingTaxDigitalPenalty, penaltiesIfSixMonthsLate, shareOfShortfallDueInAdvance, vatOnPay } from './stakeFigures';

export const deadlineItems: ChecklistItem[] = [
	{
		id: 'makingTaxDigital',
		group: 'deadlinesAndRules',
		isShownFor: isSelfEmployed,
		stakeFor: ({ answers }) =>
			isPaidUnder20Thousand(answers) ? nothingAtStake('notInYet') : stakeOf(makingTaxDigitalPenalty(), 'penalty', 'penaltyAfterLateUpdates'),
		toolPath: tradeReadyPaths.makingTaxDigital
	},
	{
		id: 'taxReturn',
		toolPath: tradeReadyPaths.keyDates,
		group: 'deadlinesAndRules',
		isShownFor: isSelfEmployed,
		stakeFor: () => stakeOf(penaltiesIfSixMonthsLate(), 'penalty', 'penaltiesIfSixMonthsLate')
	},
	{
		id: 'paymentsOnAccount',
		group: 'deadlinesAndRules',
		isShownFor: owesTaxBeyondDeductions,
		stakeFor: ({ basis }) =>
			isWorthShowing(basis.shortfall)
				? stakeOf(basis.shortfall * shareOfShortfallDueInAdvance, 'cash', 'dueInAdvance')
				: nothingAtStake('unlikelyWhileDeductionsCover')
	},
	{
		id: 'vatThreshold',
		group: 'deadlinesAndRules',
		isShownFor: (answers) => !isVatRegistered(answers) && isPaidOver50Thousand(answers),
		stakeFor: ({ basis }) => stakeOf(vatOnPay(basis), 'risk', 'vatFromYourPocket')
	},
	{
		id: 'reverseCharge',
		group: 'deadlinesAndRules',
		isShownFor: isVatRegistered,
		stakeFor: ({ basis }) => stakeOf(vatOnPay(basis), 'risk', 'vatHmrcCouldChase'),
		toolPath: tradeReadyPaths.invoice
	}
];
