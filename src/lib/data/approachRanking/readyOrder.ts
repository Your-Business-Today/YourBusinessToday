import type { PipelineFacts } from '../pipeline/pipelineFacts';

type RankedFacts = Pick<PipelineFacts, 'companyNumber' | 'readyRank' | 'draftedAt' | 'emailedCompanyNumber'>;

/** The firm an email at Ready to send is addressed to: the firm's own, or the one it is linked with. */
export function emailedFirmOf(facts: RankedFacts): string {
	return facts.emailedCompanyNumber ?? facts.companyNumber;
}

function isAddressedToItself(facts: RankedFacts): boolean {
	return emailedFirmOf(facts) === facts.companyNumber;
}

function placedFirst(first: RankedFacts, second: RankedFacts): number {
	const firstRank = first.readyRank ?? Number.POSITIVE_INFINITY;
	const secondRank = second.readyRank ?? Number.POSITIVE_INFINITY;
	if (firstRank !== secondRank) return firstRank < secondRank ? -1 : 1;
	const byDraft = (first.draftedAt ?? '').localeCompare(second.draftedAt ?? '');
	if (byDraft !== 0) return byDraft;
	const byEmail = emailedFirmOf(first).localeCompare(emailedFirmOf(second));
	if (byEmail !== 0) return byEmail;
	return Number(isAddressedToItself(second)) - Number(isAddressedToItself(first));
}

/** The firms at Ready to send in ranked order: the placed emails by place, then the rest, the oldest draft first; linked firms side by side. */
export function inRankedOrder<Facts extends RankedFacts>(ready: Facts[]): Facts[] {
	return [...ready].sort(placedFirst);
}

/** The firms the emails are addressed to, one for each email, in ranked order. */
export function emailOrderOf(rankedReady: RankedFacts[]): string[] {
	return [...new Set(rankedReady.map(emailedFirmOf))];
}

/** Each firm's place: the place of the email it shares, counted from 1. */
export function placesOf(rankedReady: RankedFacts[]): Map<string, number> {
	const emailOrder = emailOrderOf(rankedReady);
	const placeOfEmail = new Map(emailOrder.map((emailed, index) => [emailed, index + 1]));
	return new Map(rankedReady.map((facts) => [facts.companyNumber, placeOfEmail.get(emailedFirmOf(facts)) ?? emailOrder.length]));
}

/** The email order with one email moved to the place asked for, counted from 1, the others closing up around it. */
export function moveToPlace(emailOrder: string[], emailedFirm: string, place: number): string[] {
	const others = emailOrder.filter((emailed) => emailed !== emailedFirm);
	return [...others.slice(0, place - 1), emailedFirm, ...others.slice(place - 1)];
}
