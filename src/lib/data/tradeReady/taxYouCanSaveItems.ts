import { tradeReadyPaths } from './tradeReadyPaths';
import { isPaidGross, isSelfEmployed, owesTaxBeyondDeductions } from './answerReadings';
import type { ChecklistItem } from './checklistItemTypes';
import { isWorthShowing, nothingAtStake, stakeOf } from './checklistStakes';
import { savingFromWorkCosts } from './stakeFigures';

export const taxYouCanSaveItems: ChecklistItem[] = [
	{
		id: 'refund',
		group: 'taxYouCanSave',
		isShownFor: (answers) => isSelfEmployed(answers) && !isPaidGross(answers),
		stakeFor: ({ basis }) =>
			isWorthShowing(basis.refund) ? stakeOf(basis.refund, 'refund', 'couldBeOwedBack') : nothingAtStake('probablyNothingOwed'),
		toolPath: tradeReadyPaths.refundCheck
	},
	{
		id: 'workCosts',
		group: 'taxYouCanSave',
		isShownFor: () => true,
		stakeFor: ({ basis, rules }) => stakeOf(savingFromWorkCosts(basis, rules), 'saving', 'savedByClaimingCosts'),
		toolPath: tradeReadyPaths.expenses
	},
	{
		id: 'workAccount',
		group: 'taxYouCanSave',
		isShownFor: isSelfEmployed,
		stakeFor: () => nothingAtStake('makesEverythingEasier')
	},
	{
		id: 'setAside',
		group: 'taxYouCanSave',
		isShownFor: owesTaxBeyondDeductions,
		stakeFor: ({ basis }) =>
			isWorthShowing(basis.shortfall) ? stakeOf(basis.shortfall, 'cash', 'readyForJanuary') : nothingAtStake('deductionsCoverTheBill')
	}
];
