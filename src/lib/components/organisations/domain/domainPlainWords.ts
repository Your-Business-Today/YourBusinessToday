import { domainPageKinds, type DomainPageKind } from '$lib/data/businessBrainDomain';
import { ruleKinds, type RuleKind } from '$lib/data/domainRuleFacts';

const notSaidYet = 'Not said yet';

/** What a thing is, in plain words, for each kind the domain is modelled in underneath. */
const thingKindWords: Partial<Record<DomainPageKind, string>> = {
	[domainPageKinds.entity]: 'Record',
	[domainPageKinds.valueObject]: 'Detail',
	[domainPageKinds.aggregate]: 'Group',
	[domainPageKinds.domainService]: 'Operation',
	[domainPageKinds.domainEvent]: 'Event'
};

export function thingKindWord(kind: DomainPageKind): string {
	return thingKindWords[kind] ?? '';
}

/** What kind of rule it is, in plain words; a rule filed before rules had kinds has none said yet. */
const ruleKindWords: Record<RuleKind, string> = {
	[ruleKinds.gate]: 'Gate',
	[ruleKinds.always]: 'Always',
	[ruleKinds.whenever]: 'Whenever',
	[ruleKinds.term]: 'Term'
};

export function ruleKindWord(ruleKind: RuleKind | null): string {
	return ruleKind === null ? notSaidYet : ruleKindWords[ruleKind];
}
