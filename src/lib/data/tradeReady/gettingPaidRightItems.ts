import { hasLimitedCompany, isPaidGross, isPaidOver30Thousand, isRegisteredForCis, isSelfEmployed } from './answerReadings';
import type { ChecklistItem, StakeContext } from './checklistItemTypes';
import { nothingAtStake, stakeOf, type Stake, type StakeReason } from './checklistStakes';
import { tiedUpByUnregisteredRate } from './stakeFigures';
import { tradeReadyPaths } from './tradeReadyPaths';

function tiedUpUntil(context: StakeContext, reasonIfRegistered: StakeReason, reason: StakeReason): Stake {
	if (isRegisteredForCis(context.answers)) return nothingAtStake(reasonIfRegistered);
	return stakeOf(tiedUpByUnregisteredRate(context.basis, context.rules), 'tiedUp', reason);
}

export const gettingPaidRightItems: ChecklistItem[] = [
	{
		id: 'taxReference',
		toolPath: tradeReadyPaths.setUp,
		group: 'gettingPaidRight',
		isShownFor: isSelfEmployed,
		stakeFor: (context) => tiedUpUntil(context, 'neededToClaimRefund', 'tiedUpUntilReference')
	},
	{
		id: 'cisRegistration',
		toolPath: tradeReadyPaths.setUp,
		group: 'gettingPaidRight',
		isShownFor: (answers) => !isPaidGross(answers),
		stakeFor: (context) => tiedUpUntil(context, 'alreadyRegistered', 'tiedUpUntilRegistered')
	},
	{
		id: 'statements',
		toolPath: tradeReadyPaths.statements,
		group: 'gettingPaidRight',
		isShownFor: (answers) => !isPaidGross(answers),
		stakeFor: ({ basis }) => stakeOf(basis.deducted, 'risk', 'proofOfTaxPaid')
	},
	{
		id: 'grossPayment',
		group: 'gettingPaidRight',
		isShownFor: (answers) => isPaidOver30Thousand(answers) && isRegisteredForCis(answers),
		stakeFor: ({ basis }) => stakeOf(basis.deducted, 'cash', 'keptInYourAccount'),
		toolPath: tradeReadyPaths.grossStatus
	},
	{
		id: 'companyDeductions',
		group: 'gettingPaidRight',
		isShownFor: hasLimitedCompany,
		stakeFor: ({ basis }) => stakeOf(basis.deducted, 'refund', 'setAgainstPayroll')
	}
];
