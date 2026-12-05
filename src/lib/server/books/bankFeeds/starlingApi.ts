import type { StarlingFeedItem } from '$lib/data/books/bankFeeds/starlingFeedLines';
import type { FeedDays } from '$lib/data/books/bankFeeds/bankFeedWindow';
import { momentOnUkClock } from '$lib/data/ukClock';
import { addDays } from '$lib/data/calendarDays';

/** The account a token reads: Starling's ids for it and its main space, and its name. */
export type StarlingAccount = { accountUid: string; categoryUid: string; name: string };

/** Starling would not answer, with why in words a person can act on. The token never appears in the message. */
export class StarlingRefusal extends Error {}

const starlingApi = 'https://api.starlingbank.com/api/v2';
const HttpStatus = { unauthorised: 401, forbidden: 403 } as const;
const startOfDay = '00:00';
const theDayAfter = 1;

type StarlingAccountRow = { accountUid: string; defaultCategory: string; name: string };

/** The token's first account, which is the business account a business token reads; refused when the token is not accepted. */
export async function readStarlingAccount(token: string): Promise<StarlingAccount> {
	const answer = (await askStarling(token, '/accounts')) as { accounts?: StarlingAccountRow[] };
	const [account] = answer.accounts ?? [];
	if (account === undefined) throw new StarlingRefusal('Starling says this token reads no account.');
	return { accountUid: account.accountUid, categoryUid: account.defaultCategory, name: account.name };
}

/** Every transaction on the account's main space over the whole UK days given. */
export async function readStarlingFeed(token: string, account: StarlingAccount, days: FeedDays): Promise<StarlingFeedItem[]> {
	const from = ukMidnightOf(days.from);
	const to = ukMidnightOf(addDays(days.to, theDayAfter));
	const range = `minTransactionTimestamp=${encodeURIComponent(from)}&maxTransactionTimestamp=${encodeURIComponent(to)}`;
	const path = `/feed/account/${account.accountUid}/category/${account.categoryUid}/transactions-between?${range}`;
	const answer = (await askStarling(token, path)) as { feedItems?: StarlingFeedItem[] };
	return answer.feedItems ?? [];
}

function ukMidnightOf(date: string): string {
	const midnight = momentOnUkClock({ date, time: startOfDay }) as Date;
	return midnight.toISOString();
}

async function askStarling(token: string, path: string): Promise<unknown> {
	const response = await fetch(`${starlingApi}${path}`, { headers: { authorization: `Bearer ${token}`, accept: 'application/json' } });
	if (response.status === HttpStatus.unauthorised) {
		throw new StarlingRefusal('Starling did not accept the token. It may have been deleted or mistyped: make a new one and paste it again.');
	}
	if (response.status === HttpStatus.forbidden) {
		throw new StarlingRefusal('Starling refused the token for want of a permission. Make a new one with account:read, balance:read and transaction:read ticked.');
	}
	if (!response.ok) throw new StarlingRefusal(`Starling answered ${response.status} and the statement could not be read. It is tried again tomorrow night.`);
	return response.json();
}
