import { nextPageOf, parseTenderRelease, releasesIn, type TenderNotice } from './tenderNoticeRecord';
import { tenderFeeds, type TenderFeed } from './tenderFeeds';

const mostPages = 20;
const fetchTimeoutMilliseconds = 30_000;
const millisecondsPerDay = 86_400_000;

/** Every tender both feeds published on the day, following each feed's pages to its last. */
export async function listTenderNotices(day: string): Promise<TenderNotice[]> {
	const perFeed = await Promise.all(tenderFeeds.map((feed) => listFeedDay(feed, day)));
	return perFeed.flat();
}

async function listFeedDay(feed: TenderFeed, day: string): Promise<TenderNotice[]> {
	const notices: TenderNotice[] = [];
	let page: string | null = feed.firstPageOf(day, dayAfter(day)).toString();
	for (let pagesRead = 0; page !== null && pagesRead < mostPages; pagesRead += 1) {
		const body = await requestFeed(feed, page);
		notices.push(...releasesIn(body).flatMap((release) => {
			const notice = parseTenderRelease(release, feed.noticeLinkOf);
			return notice === null ? [] : [notice];
		}));
		page = nextPageOf(body);
	}
	return notices;
}

async function requestFeed(feed: TenderFeed, page: string): Promise<unknown> {
	const response = await fetch(page, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(fetchTimeoutMilliseconds) });
	if (!response.ok) throw new Error(`${feed.name} answered with status ${response.status}`);
	return response.json();
}

function dayAfter(day: string): string {
	return new Date(new Date(day).getTime() + millisecondsPerDay).toISOString().slice(0, 10);
}
