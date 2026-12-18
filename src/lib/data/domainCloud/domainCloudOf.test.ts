import { describe, expect, it } from 'vitest';
import { domainCloudOf } from './domainCloudOf';
import { cloudShown, cloudWordSizes } from './cloudShown';
import type { DomainFieldFact, DomainPageKind } from '$lib/data/businessBrainDomain';
import type { DomainRule, DomainThing } from '$lib/data/domainReading';
import type { DomainContextSummary, OrganisationDomain } from '$lib/data/organisationDomain';

const referenceTo = (ref: string): DomainFieldFact => ({ name: ref, label: ref, type: 'reference', ref, isRequired: true, notes: '' });

function thing(slug: string, kind: DomainPageKind, areaSlug: string, extra: Partial<DomainThing> = {}): DomainThing {
	const noFacts = { identity: null, lifecycle: [], keptIn: null, memberSlugs: [], marksThingSlug: null, marksStatus: null, reactors: { roles: [], ruleSlugs: [] } };
	const page = { pageId: slug, slug, kind, title: `The ${slug}`, summary: `About ${slug}`, fields: [], statuses: [], aggregateRootSlug: null, groupSlug: null };
	return { ...noFacts, ...page, areaSlug, areaTitle: `The ${areaSlug}`, ...extra };
}

function area(slug: string, extra: Partial<DomainContextSummary>): DomainContextSummary {
	return { pageId: slug, slug, title: `The ${slug}`, summary: '', isCoreDomain: false, subdomain: null, blocks: [], ...extra };
}

const job = thing('job', 'entity', 'works', { fields: [referenceTo('client'), referenceTo('ghost')] });
const client = thing('client', 'entity', 'clients');
const visit = thing('visit', 'entity', 'works', { fields: [referenceTo('job')] });
const jobFile = thing('job-file', 'aggregate', 'works', { aggregateRootSlug: 'job', memberSlugs: ['visit'] });
const lonely = thing('lonely', 'value_object', 'finance');
const scheduled = thing('job-scheduled', 'domain_event', 'works', { marksThingSlug: 'job' });
const pricing = thing('pricing', 'domain_service', 'works');
const rule = { slug: 'paid-first', governs: ['job', 'visit'] } as DomainRule;

const domain = {
	things: [job, client, visit, jobFile, lonely, scheduled, pricing],
	rules: [rule],
	glossaries: [],
	contexts: [area('works', { subdomain: 'core' }), area('clients', {}), area('finance', { subdomain: 'generic' })]
} as unknown as OrganisationDomain;

const cloud = domainCloudOf(domain);
const wordNamed = (slug: string) => cloud.words.find((word) => word.slug === slug);

describe('the domain as a word cloud', () => {
	it('makes a word of every record, detail and group, and none of an event or a service', () => {
		expect(cloud.words.map((word) => word.slug)).toEqual(['job', 'client', 'visit', 'job-file', 'lonely']);
		expect(cloud.areaCount).toBe(3);
	});

	it('counts what a thing touches either way round, through its fields and its group, ignoring what is not filed', () => {
		expect(wordNamed('job')?.touches.sort()).toEqual(['client', 'job-file', 'visit']);
		expect(wordNamed('client')?.touches).toEqual(['job']);
		expect(wordNamed('visit')?.touches.sort()).toEqual(['job', 'job-file']);
		expect(wordNamed('lonely')?.touches).toEqual([]);
	});

	it('names the rules governing a thing and the events marking it', () => {
		expect(wordNamed('job')).toMatchObject({ ruleCount: 1, eventTitles: ['The job-scheduled'] });
		expect(wordNamed('client')).toMatchObject({ ruleCount: 0, eventTitles: [] });
	});

	it("colours a word by its area's part, an area that says none being supporting", () => {
		expect([wordNamed('job'), wordNamed('client'), wordNamed('lonely')].map((word) => word?.areaKind)).toEqual(['core', 'supporting', 'generic']);
	});
});

describe('the words the cloud shows', () => {
	it('shows the whole business with the most-touched largest and in the middle', () => {
		const shown = cloudShown(cloud, null);
		expect(shown).toHaveLength(5);
		expect(shown[2]).toMatchObject({ slug: 'job', size: cloudWordSizes.largest, isChosen: false });
		expect(shown.find((word) => word.slug === 'lonely')?.size).toBe(cloudWordSizes.smallest);
	});

	it('shrinks to the chosen thing and what it touches', () => {
		const shown = cloudShown(cloud, 'client');
		expect(shown.map((word) => word.slug).sort()).toEqual(['client', 'job']);
		expect(shown.find((word) => word.isChosen)).toMatchObject({ slug: 'client', size: cloudWordSizes.chosen });
	});

	it('shows the whole business when the chosen thing is not in the cloud', () => {
		expect(cloudShown(cloud, 'gone')).toHaveLength(5);
	});
});
