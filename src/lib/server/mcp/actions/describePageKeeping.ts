import { formatBritishDate } from '$lib/data/britishDate';
import { isPageRetired, type PageKeeping } from '$lib/data/businessBrainPageKeeping';

/** How a page is kept, in the sentences a Claude reads above the page. */
export function describePageKeeping(keeping: PageKeeping): string {
	if (isPageRetired(keeping)) return retiredSentence(keeping);
	const owner = keeping.ownerRole === null ? 'No owner role is named for this page.' : `Owned by the role: ${keeping.ownerRole}.`;
	const checked = keeping.lastCheckedOn === null ? 'Nobody has checked it yet.' : `Last checked ${formatBritishDate(keeping.lastCheckedOn)}.`;
	return `${owner} ${checked}`;
}

function retiredSentence({ retiredAt, foldedIntoPageId }: PageKeeping): string {
	const folded = foldedIntoPageId === null ? '' : ` Its knowledge was folded into page ${foldedIntoPageId}: read that one.`;
	return `RETIRED on ${formatBritishDate(retiredAt ?? '')}: it has left search, the index and the chatbots and is kept for its history.${folded}`;
}
