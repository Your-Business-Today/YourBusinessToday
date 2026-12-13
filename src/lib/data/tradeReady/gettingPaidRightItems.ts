import { hasLimitedCompany, isPaidGross, isPaidOver30Thousand, isRegisteredForCis, isSelfEmployed } from './answerReadings';
import type { ChecklistItem, StakeContext } from './checklistItemTypes';
import { nothingAtStake, stakeOf, type Stake, type StakeReason } from './checklistStakes';
import { tiedUpByUnregisteredRate } from './stakeFigures';

function tiedUpUntil(context: StakeContext, reasonIfRegistered: StakeReason, reason: StakeReason): Stake {
	if (isRegisteredForCis(context.answers)) return nothingAtStake(reasonIfRegistered);
	return stakeOf(tiedUpByUnregisteredRate(context.basis, context.rules), 'tiedUp', reason);
}

export const gettingPaidRightItems: ChecklistItem[] = [
	{
		id: 'taxReference',
		group: 'gettingPaidRight',
		isShownFor: isSelfEmployed,
		stakeFor: (context) => tiedUpUntil(context, 'neededToClaimRefund', 'tiedUpUntilReference')
	},
	{
		id: 'cisRegistration',
		group: 'gettingPaidRight',
		isShownFor: (answers) => !isPaidGross(answers),
		stakeFor: (context) => tiedUpUntil(context, 'alreadyRegistered', 'tiedUpUntilRegistered')
	},
	{
		id: 'statements',
		group: 'gettingPaidRight',
		isShownFor: (answers) => !isPaidGross(answers),
		stakeFor: ({ basis }) => stakeOf(basis.deducted, 'risk', 'proofOfTaxPaid')
	},
	{
		id: 'grossPayment',
		group: 'gettingPaidRight',
		isShownFor: (answers) => isPaidOver30Thousand(answers) && isRegisteredForCis(answers),
		stakeFor: ({ basis }) => stakeOf(basis.deducted, 'cash', 'keptInYourAccount')
	},
	{
		id: 'companyDeductions',
		group: 'gettingPaidRight',
		isShownFor: hasLimitedCompany,
		stakeFor: ({ basis }) => stakeOf(basis.deducted, 'refund', 'setAgainstPayroll')
	}
];
