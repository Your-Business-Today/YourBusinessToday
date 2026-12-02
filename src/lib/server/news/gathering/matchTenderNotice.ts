import { formatBritishDate } from '$lib/data/britishDate';
import { matchWatchedWord, type WatchedMatch } from './matchWatchedWord';
import type { TenderNotice } from '$lib/server/tenders/tenderNoticeRecord';
import type { WatchedThing } from '$lib/data/news/watchListRules';

const sectorCodeKind = 'sector_code';
const cpvCodeLength = 8;
const cpvDivisionLength = 2;
const trailingZeros = /0+$/;

/** A tender matches a watched CPV code first, the code's whole branch of the tree included, and then a watched word in its title or description. */
export function matchTenderNotice(notice: TenderNotice, watchList: WatchedThing[]): WatchedMatch | null {
	const code = watchList.find((thing) => thing.kind === sectorCodeKind && coversAnyOf(thing.value, notice.cpvCodes));
	if (code !== undefined) return { watchedThingId: code.id, matchReason: `CPV code: ${code.value}` };
	return matchWatchedWord(`${notice.title} ${notice.description}`, watchList);
}

/** A watched CPV code covers every code below it: 45000000 covers all construction work, 45210000 only building construction. A SIC code covers none. */
function coversAnyOf(watchedCode: string, cpvCodes: string[]): boolean {
	const figures = watchedCode.slice(0, cpvCodeLength);
	const isCpvCode = figures.length === cpvCodeLength;
	if (!isCpvCode) return false;
	const branch = figures.replace(trailingZeros, '').padEnd(cpvDivisionLength, '0');
	return cpvCodes.some((code) => code.startsWith(branch));
}

/** The story's line: who is buying, what it is worth and when bids close, as far as the notice says. */
export function tenderStoryNote(notice: TenderNotice): string {
	const opening = notice.buyer === '' ? 'Tender' : `Tender from ${notice.buyer}`;
	return [opening, worthOf(notice.value), closingOf(notice.closesOn)].filter((part) => part !== '').join(', ');
}

function worthOf(value: TenderNotice['value']): string {
	if (value === null) return '';
	return `worth ${formatValue(value)}`;
}

function closingOf(closesOn: string | null): string {
	if (closesOn === null) return '';
	return `closes ${formatBritishDate(closesOn)}`;
}

function formatValue(value: NonNullable<TenderNotice['value']>): string {
	return new Intl.NumberFormat('en-GB', { style: 'currency', currency: value.currency, maximumFractionDigits: 0 }).format(value.amount);
}
