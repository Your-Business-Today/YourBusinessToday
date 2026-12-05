import { filingKindLabels, type FilingKind } from '$lib/data/filingKinds';
import { newestFirst, type RecordedChange } from './recordedChange';

/** A filing as it is kept against its company. */
export type KeptFiling = { transactionId: string; filedOn: string; kind: FilingKind; sentence: string };

/** A change of a company's standing flags as the feed keeps it: the detail opens with the company's name and a colon. */
export type KeptStandingChange = { id: string; createdAt: string; detail: string };

export const warningFlagLabel = 'Warning flag';

const nameSeparator = ': ';
const dayLength = 10;

function changeOfFiling(filing: KeptFiling): RecordedChange {
	return { key: filing.transactionId, happenedOn: filing.filedOn, label: filingKindLabels[filing.kind], sentence: filing.sentence };
}

function changeOfStanding(change: KeptStandingChange): RecordedChange {
	const nameEndsAt = change.detail.indexOf(nameSeparator);
	const sentence = nameEndsAt < 0 ? change.detail : change.detail.slice(nameEndsAt + nameSeparator.length);
	return { key: change.id, happenedOn: change.createdAt.slice(0, dayLength), label: warningFlagLabel, sentence };
}

/** Everything kept about one company, newest first: its filings and the changes of its warning flags. */
export function companyChangesOf(filings: KeptFiling[], standingChanges: KeptStandingChange[]): RecordedChange[] {
	return newestFirst([...filings.map(changeOfFiling), ...standingChanges.map(changeOfStanding)]);
}
