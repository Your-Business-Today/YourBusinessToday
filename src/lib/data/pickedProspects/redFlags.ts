import { daysAgo } from '$lib/data/days';
import { filingKinds, type FilingKind } from '$lib/data/filingKinds';

/** A filing as the red flags read it: what it is and the day it was filed, YYYY-MM-DD. */
export type FlaggableFiling = { kind: FilingKind; filedOn: string };

/**
 * How far back a red flag counts, and how many of a thing make one. James, 7 Dec 2026, on KGA Enterprises (dormant,
 * then five years of accounts filed in one day) and FRS Car Parts (strike-off stopped, three owners in four years):
 * "add ignoring of companies with red flags like that".
 */
export const redFlagRules = { lookBackDays: 3 * 365, accountsFiledInOneDay: 2, directorsGone: 2 } as const;

function strikeOffNotices(filings: FlaggableFiling[]): string[] {
	const notices = filings.filter((filing) => filing.kind === filingKinds.gazetteNotice);
	return notices.length === 0 ? [] : [`a gazette notice of strike-off on ${notices[0].filedOn}`];
}

function accountsCaughtUpInOneDay(filings: FlaggableFiling[]): string[] {
	const accountsByDay = new Map<string, number>();
	for (const filing of filings.filter((each) => each.kind === filingKinds.accounts)) accountsByDay.set(filing.filedOn, (accountsByDay.get(filing.filedOn) ?? 0) + 1);
	const catchUps = [...accountsByDay].filter(([, count]) => count >= redFlagRules.accountsFiledInOneDay);
	return catchUps.map(([day, count]) => `${count} sets of accounts filed on ${day}`);
}

function directorsComingAndGoing(filings: FlaggableFiling[], since: string): string[] {
	const goneCount = filings.filter((filing) => filing.kind === filingKinds.officerResigned).length;
	return goneCount >= redFlagRules.directorsGone ? [`${goneCount} directors gone since ${since}`] : [];
}

/** The red flags in a firm's filings of the last three years, each a short phrase; none for a firm that looks sound. */
export function redFlagsOf(filings: FlaggableFiling[], now: number = Date.now()): string[] {
	const since = daysAgo(redFlagRules.lookBackDays, now);
	const recent = filings.filter((filing) => filing.filedOn !== '' && filing.filedOn >= since);
	return [...strikeOffNotices(recent), ...accountsCaughtUpInOneDay(recent), ...directorsComingAndGoing(recent, since)];
}

/** The note kept on a firm skipped for its red flags, in the words a person reads on its card. */
export function redFlagSkipNote(flags: string[]): string {
	return `Skipped by itself for red flags on Companies House: ${flags.join('; ')}.`;
}
