import { formatBritishDate } from '$lib/data/britishDate';
import type { TrustFact } from './trustFact';
import type { TrustFactKey } from './trustFactKeys';
import { openFact } from './openFact';

export type FactsInForce = Map<TrustFactKey, TrustFact>;

/** The fact as the records hold it with the day it was last checked, or what is still to confirm when there is none in force. */
export function trustFactLine(facts: FactsInForce, key: TrustFactKey, stillToConfirm: string): string {
	const fact = facts.get(key);
	if (fact === undefined) return openFact(stillToConfirm);
	return `${fact.statement} (last checked ${formatBritishDate(fact.lastCheckedOn)})`;
}

/** The evidence each fact in force points to, to link beside it. */
export function trustFactEvidenceLinks(facts: FactsInForce): { label: string; href: string }[] {
	return [...facts.values()]
		.filter((fact) => fact.evidenceAddress !== null)
		.map((fact) => ({
			label: `Evidence: ${fact.statement}`,
			href: String(fact.evidenceAddress)
		}));
}
