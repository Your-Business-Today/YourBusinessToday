import type { ChecklistAnswers } from './checklistAnswers';
import { checklistBasisFor, type ChecklistBasis, type TypedRefundFigures } from './checklistBasis';
import { deadlineItems } from './deadlineItems';
import { gettingPaidRightItems } from './gettingPaidRightItems';
import { itemStatuses, type ChecklistItem, type ChecklistItemId, type ItemStatus, type StakedItem } from './checklistItemTypes';
import { isWorthShowing, stakeKindOrder } from './checklistStakes';
import { onSiteItems } from './onSiteItems';
import { taxYouCanSaveItems } from './taxYouCanSaveItems';
import type { TaxYearRules } from '$lib/data/taxCalculator/taxRuleTypes';

export const checklistItems: ChecklistItem[] = [...gettingPaidRightItems, ...taxYouCanSaveItems, ...deadlineItems, ...onSiteItems];

export type ItemStatuses = Partial<Record<ChecklistItemId, ItemStatus>>;

export type RankedChecklist = {
	basis: ChecklistBasis;
	shown: StakedItem[];
	open: StakedItem[];
	onSite: StakedItem[];
	sorted: StakedItem[];
	biggestOpenAmount: number;
};

const amountWhenNothingCanBeCounted = -1;

export function rankChecklist(answers: ChecklistAnswers, typed: TypedRefundFigures, statuses: ItemStatuses, rules: TaxYearRules): RankedChecklist {
	const basis = checklistBasisFor(answers, typed, rules);
	const shownItems = checklistItems.filter((item) => item.isShownFor(answers));
	const shown = shownItems.map((item) => ({ ...item, stake: item.stakeFor({ answers, basis, rules }) }));
	const isSorted = (item: StakedItem) => statuses[item.id] === itemStatuses.done;
	const isOnSite = ({ stake }: StakedItem) => stake.amount === null;
	const stillToSort = shown.filter((item) => !isSorted(item));
	const open = stillToSort.filter((item) => !isOnSite(item)).sort(byMoneyAtStake);
	return {
		basis,
		shown,
		open,
		onSite: stillToSort.filter(isOnSite),
		sorted: shown.filter(isSorted).sort(byMoneyAtStake),
		biggestOpenAmount: biggestAmountAmong(open)
	};
}

function biggestAmountAmong(items: StakedItem[]): number {
	const amounts = items.map(({ stake }) => stake.amount ?? 0).filter(isWorthShowing);
	return Math.max(0, ...amounts);
}

function byMoneyAtStake({ stake: first }: StakedItem, { stake: second }: StakedItem): number {
	const firstAmount = first.amount ?? amountWhenNothingCanBeCounted;
	const secondAmount = second.amount ?? amountWhenNothingCanBeCounted;
	return secondAmount - firstAmount || stakeKindOrder[first.kind] - stakeKindOrder[second.kind];
}
