import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';
import type { ChecklistAnswers } from './checklistAnswers';
import type { ChecklistBasis } from './checklistBasis';
import type { Stake } from './checklistStakes';

export type ChecklistGroup = 'gettingPaidRight' | 'taxYouCanSave' | 'deadlinesAndRules' | 'onSite';

export type ChecklistItemId =
	| 'taxReference'
	| 'cisRegistration'
	| 'statements'
	| 'grossPayment'
	| 'companyDeductions'
	| 'refund'
	| 'workCosts'
	| 'workAccount'
	| 'setAside'
	| 'makingTaxDigital'
	| 'taxReturn'
	| 'paymentsOnAccount'
	| 'vatThreshold'
	| 'reverseCharge'
	| 'insurance'
	| 'siteCard'
	| 'rightToWork';

export type StakeContext = { answers: ChecklistAnswers; basis: ChecklistBasis; rules: TaxYearRules };

export type ChecklistItem = {
	id: ChecklistItemId;
	group: ChecklistGroup;
	isShownFor: (answers: ChecklistAnswers) => boolean;
	stakeFor: (context: StakeContext) => Stake;
	toolPath?: string;
};

export type ItemStatus = 'done' | 'notDone' | 'unsure';

export const itemStatuses = { done: 'done', notDone: 'notDone', unsure: 'unsure' } as const satisfies Record<ItemStatus, ItemStatus>;

export type StakedItem = ChecklistItem & { stake: Stake };
