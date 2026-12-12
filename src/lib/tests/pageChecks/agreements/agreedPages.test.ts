import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { agreedPages } from './agreedPages';
import { faultsInAgreement, type PageAgreement } from './pageAgreement';
import { nothingMadeUp } from '../standIn/madeUpData';

const emptyVisit = {
	name: 'with nothing yet',
	address: '/made-up',
	isSignedIn: true,
	isEmpty: true,
	madeUp: () => nothingMadeUp,
	mustShow: [],
	mustOffer: []
};

describe('the agreed pages', () => {
	it('can each be checked as written', () => {
		expect(agreedPages.flatMap(faultsInAgreement)).toEqual([]);
	});

	it('are each a page of the site, agreed once', () => {
		const routes = agreedPages.map(({ route }) => route);
		expect(routes.filter((route) => !existsSync(`src/routes${route}/+page.svelte`))).toEqual([]);
		expect(new Set(routes).size).toBe(routes.length);
	});

	it('refuse an agreement with no line, no visit, or an empty visit that offers nothing next', () => {
		const unfinished: PageAgreement = { route: '/made-up', agreed: ' ', visits: [] };
		expect(faultsInAgreement(unfinished)).toHaveLength(2);
		expect(faultsInAgreement({ route: '/made-up', agreed: 'A made-up page.', visits: [emptyVisit] })).toEqual([
			'The empty visit "with nothing yet" to /made-up agrees nothing the person can do next: name it in mustOffer.'
		]);
	});
});
