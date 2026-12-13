import { formatBritishDate } from '$lib/data/britishDate';
import { ValuationDueStandings } from '$lib/legacyArchives/jbb/projects/valuationDue';
import type { ArchivedProjectListing } from '$lib/legacyArchives/jbb/projects/archivedProjectsListed';
import type { BadgeTone } from '$lib/components/site/badgeTones';

/** How the portal's next valuation badge read: the date, and a pill when it was overdue or due within the week. */
export type ValuationDueReading = { text: string; pill: { label: string; tone: BadgeTone } | null; isMuted: boolean };

const finishedMark = '—';
const notSetWords = 'Not set';
const pills = {
	[ValuationDueStandings.overdue]: { label: 'Overdue', tone: 'negative' },
	[ValuationDueStandings.dueSoon]: { label: 'Due soon', tone: 'warning' }
} as const;

export function valuationDueReadingOf(listing: ArchivedProjectListing): ValuationDueReading {
	const { dueStanding, nextDueOn } = listing;
	if (dueStanding === ValuationDueStandings.finished) return { text: finishedMark, pill: null, isMuted: true };
	if (nextDueOn === null) return { text: notSetWords, pill: null, isMuted: true };
	const text = formatBritishDate(nextDueOn);
	const isOnHold = dueStanding === ValuationDueStandings.onHold;
	return { text, pill: pillFor(dueStanding), isMuted: isOnHold };
}

function pillFor(standing: string): ValuationDueReading['pill'] {
	if (standing === ValuationDueStandings.overdue) return pills[ValuationDueStandings.overdue];
	if (standing === ValuationDueStandings.dueSoon) return pills[ValuationDueStandings.dueSoon];
	return null;
}
