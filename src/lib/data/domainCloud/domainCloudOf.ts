import { domainPageKinds, subdomainKinds, type SubdomainKind } from '$lib/data/businessBrainDomain';
import { domainKindsWithFields } from '$lib/data/businessBrainDomainRules';
import { rulesGoverning } from '$lib/data/domainThingLinks';
import type { DomainThing } from '$lib/data/domainReading';
import type { DomainContextSummary, OrganisationDomain } from '$lib/data/organisationDomain';
import type { DomainCloud, DomainCloudWord } from './domainCloud';
import { touchesBetween } from './domainCloudTouches';

/** The domain as a word cloud: each record, detail and group a word, with what it touches, the rules governing it and its events, counted from what is filed. */
export function domainCloudOf(domain: OrganisationDomain): DomainCloud {
	const { things, rules, contexts } = domain;
	const kept = things.filter((thing) => domainKindsWithFields.includes(thing.kind));
	const touches = touchesBetween(kept);
	const areaKinds = new Map(contexts.map((context) => [context.slug, areaKindOf(context)]));
	const wordOf = (thing: DomainThing): DomainCloudWord => ({
		slug: thing.slug,
		title: thing.title,
		summary: thing.summary,
		areaTitle: thing.areaTitle,
		areaKind: areaKinds.get(thing.areaSlug) ?? subdomainKinds.supporting,
		touches: touches.get(thing.slug) ?? [],
		ruleCount: rulesGoverning(rules, thing.slug).length,
		eventTitles: eventTitlesMarking(things, thing.slug)
	});
	return { words: kept.map(wordOf), areaCount: contexts.length };
}

/** The part an area plays; one filed before areas said so is the core when it is marked as the heart of the business, else supporting. */
function areaKindOf({ subdomain, isCoreDomain }: DomainContextSummary): SubdomainKind {
	if (subdomain !== null) return subdomain;
	return isCoreDomain ? subdomainKinds.core : subdomainKinds.supporting;
}

function eventTitlesMarking(things: DomainThing[], thingSlug: string): string[] {
	const events = things.filter((thing) => thing.kind === domainPageKinds.domainEvent && thing.marksThingSlug === thingSlug);
	return events.map((event) => event.title);
}
