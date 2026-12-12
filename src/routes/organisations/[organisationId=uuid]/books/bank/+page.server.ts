import { readBankPage } from '$lib/server/books/bankPage';
import { findBankFeed } from '$lib/server/books/bankFeeds/bankFeeds';
import { bankFeedStandingOf } from '$lib/data/books/page/bankFeedStanding';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { bankFeedActions } from './bankFeedActions';
import { pressing } from '$lib/server/books/presses/booksPress';
import { moneyOutPresses } from '$lib/server/books/presses/moneyOutPresses';
import { readBankMatchChoices } from '$lib/server/books/presses/bankMatchChoices';
import { bankPresses } from '$lib/server/books/presses/bankPresses';
import { readBankRulesPanel } from '$lib/server/books/bankRulesPage';
import type { PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its statement lines and feed. */
export const load: PageServerLoad = async ({ parent }) => {
	const { booksOrganisation } = await parent();
	const service = supabaseServiceClient();
	const [bank, feed, matchChoices, bankRules] = await Promise.all([
		readBankPage(service, booksOrganisation.id),
		findBankFeed(service, booksOrganisation.id),
		readBankMatchChoices(service, booksOrganisation.id),
		readBankRulesPanel(service, booksOrganisation.id)
	]);
	return { bank, bankFeed: bankFeedStandingOf(feed), matchChoices, bankRules };
};

export const actions = {
	...bankFeedActions,
	matchToInvoice: pressing(moneyOutPresses.matchToInvoice),
	matchToCost: pressing(moneyOutPresses.matchToCost),
	unmatchBankLine: pressing(bankPresses.unmatchBankLine),
	deleteBankLine: pressing(bankPresses.deleteBankLine),
	setBankRule: pressing(bankPresses.setBankRule),
	deleteBankRule: pressing(bankPresses.deleteBankRule)
};
