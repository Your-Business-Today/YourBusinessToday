import { readBankPage } from '$lib/server/books/bankPage';
import { findBankFeed } from '$lib/server/books/bankFeeds/bankFeeds';
import { bankFeedStandingOf } from '$lib/data/books/page/bankFeedStanding';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { bankFeedActions } from './bankFeedActions';
import type { PageServerLoad } from './$types';

/** The layout has already let the person into the organisation's books, so the service client may read its statement lines and feed. */
export const load: PageServerLoad = async ({ parent }) => {
	const { booksOrganisation } = await parent();
	const service = supabaseServiceClient();
	const [bank, feed] = await Promise.all([readBankPage(service, booksOrganisation.id), findBankFeed(service, booksOrganisation.id)]);
	return { bank, bankFeed: bankFeedStandingOf(feed) };
};

export const actions = bankFeedActions;
