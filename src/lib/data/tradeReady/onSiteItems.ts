import type { ChecklistItem, ChecklistItemId } from './checklistItemTypes';
import { onSiteStake } from './checklistStakes';

function onSiteItem(id: ChecklistItemId): ChecklistItem {
	return { id, group: 'onSite', isShownFor: () => true, stakeFor: () => onSiteStake };
}

export const onSiteItems: ChecklistItem[] = [onSiteItem('insurance'), onSiteItem('siteCard'), onSiteItem('rightToWork')];
