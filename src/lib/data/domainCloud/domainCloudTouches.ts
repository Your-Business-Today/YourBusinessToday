import type { DomainThing } from '$lib/data/domainReading';

/** Each thing's slug with the other things it touches, either way round: a field naming the other, or a group holding the other as its member or root. */
export function touchesBetween(things: DomainThing[]): Map<string, string[]> {
	const filedSlugs = new Set(things.map((thing) => thing.slug));
	const touched = new Map(things.map((thing) => [thing.slug, new Set<string>()]));
	const join = (first: string, second: string) => {
		if (first === second || !filedSlugs.has(second)) return;
		touched.get(first)?.add(second);
		touched.get(second)?.add(first);
	};
	things.forEach((thing) => slugsNamedBy(thing).forEach((named) => join(thing.slug, named)));
	return new Map([...touched].map(([slug, slugs]) => [slug, [...slugs]]));
}

function slugsNamedBy({ fields, memberSlugs, aggregateRootSlug }: DomainThing): string[] {
	const referenced = fields.flatMap(({ ref }) => (ref === null ? [] : [ref]));
	const root = aggregateRootSlug === null ? [] : [aggregateRootSlug];
	return [...referenced, ...memberSlugs, ...root];
}
