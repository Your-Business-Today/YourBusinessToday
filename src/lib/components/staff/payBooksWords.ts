import { formatBritishDate } from '$lib/data/britishDate';
import type { PayPosting } from '$lib/server/staff/payBooks/postedPay';

export const payAccountsPanelTitle = 'Accounts staff pay posts to';
export const payAccountsIntroduction =
	'Approved pay posts one journal on its pay day: the costs to these expense accounts and what is owed to these liabilities. Choose them once; a new choice applies to pay posted after it.';
export const inTheBooksPanelTitle = 'In the books';
export const notPostedYet = 'Nothing from this period is posted to the books yet.';
export const postButtonLabel = 'Post to the books';

/** One posting, as the period's page and the connector say it. */
export function postingInWords(posting: PayPosting, versionNumber: number | undefined): string {
	const version = versionNumber === undefined ? 'A filing' : `Version ${versionNumber}`;
	const reversed = posting.isReversed ? ', since reversed by a correction' : '';
	return `${version} posted ${formatBritishDate(posting.postedAt)}${reversed}`;
}
