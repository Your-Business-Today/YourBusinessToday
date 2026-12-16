import type { TrustFactKey } from './trustFactKeys';

/** One fact as YBT's records hold it, with the day someone last checked it and the day it stops being true. */
export type TrustFact = {
	key: TrustFactKey;
	statement: string;
	evidenceAddress: string | null;
	lastCheckedOn: string;
	lapsesOn: string | null;
};

/** The facts the page may show today: one a day past its lapse date is left out, as if never recorded. */
export function factsInForce(facts: TrustFact[], today: string): Map<TrustFactKey, TrustFact> {
	const inForce = facts.filter((fact) => !hasLapsed(fact, today));
	return new Map(inForce.map((fact) => [fact.key, fact]));
}

export function hasLapsed(fact: { lapsesOn: string | null }, today: string): boolean {
	if (fact.lapsesOn === null) return false;
	return fact.lapsesOn < today;
}

/** A fact as the records hold it, with whether it has lapsed, for the people who keep it. */
export type HeldTrustFact = TrustFact & { hasLapsed: boolean };

export function heldTrustFacts(facts: TrustFact[], today: string): HeldTrustFact[] {
	return facts.map((fact) => ({ ...fact, hasLapsed: hasLapsed(fact, today) }));
}
