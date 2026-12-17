import { describe, expect, it } from 'vitest';
import { emailOrderOf, inRankedOrder, moveToPlace, placesOf } from './readyOrder';
import { placeRefusal } from './rankRules';
import { describeRanking, describeTodaysLine } from './readyRanking';

const firm = (companyNumber: string, readyRank: number | null, draftedAt: string, emailedCompanyNumber = companyNumber) => ({ companyNumber, readyRank, draftedAt, emailedCompanyNumber });

const craggy = firm('04938327', 2, '2026-12-03', '07456949');
const whiteSpider = firm('07456949', 2, '2026-12-03');
const activeConnect = firm('04512966', 1, '2026-12-04');
const olderUnplaced = firm('07035347', null, '2026-12-01');
const newerUnplaced = firm('06215613', null, '2026-12-02');
const ranked = inRankedOrder([newerUnplaced, craggy, olderUnplaced, whiteSpider, activeConnect]);

describe('the order of the emails at Ready to send', () => {
	it('lists the placed emails by place, then the rest, the oldest draft first', () => {
		expect(ranked.map((each) => each.companyNumber)).toEqual(['04512966', '07456949', '04938327', '07035347', '06215613']);
	});

	it('counts linked firms as the one email they share, the firm it is addressed to first', () => {
		expect(emailOrderOf(ranked)).toEqual(['04512966', '07456949', '07035347', '06215613']);
		const places = placesOf(ranked);
		expect(places.get('04938327')).toBe(2);
		expect(places.get('07456949')).toBe(2);
		expect(places.get('06215613')).toBe(4);
	});

	it('moves one email to a place and closes the others up around it', () => {
		const order = emailOrderOf(ranked);
		expect(moveToPlace(order, '06215613', 1)).toEqual(['06215613', '04512966', '07456949', '07035347']);
		expect(moveToPlace(order, '04512966', 4)).toEqual(['07456949', '07035347', '06215613', '04512966']);
		expect(moveToPlace(order, '07456949', 2)).toEqual(order);
	});

	it('refuses a place that is not among the emails ready, and never rounds one', () => {
		expect(placeRefusal(3, 4)).toBeNull();
		expect(placeRefusal(0, 4)).toContain('from 1 to 4');
		expect(placeRefusal(5, 4)).toContain('from 1 to 4');
		expect(placeRefusal(2.5, 4)).toContain('whole number');
		expect(placeRefusal(Number.NaN, 4)).toContain('whole number');
	});
});

describe('what a row at Ready to send says', () => {
	const ranking = { place: 3, outOf: 73, kindOfBusiness: 'Forecourt electrical contractor', cash: 786000, averageEmployees: 26, fit: 4, hasNoteWaiting: false, isLinedUp: false, sendOn: null };

	it('sets the firm beside the others in the same points', () => {
		expect(describeRanking(ranking)).toBe('place 3 of 73 · Forecourt electrical contractor · £786k cash · 26 staff · Fit 4 of 5');
	});

	it('says what is not known yet', () => {
		expect(describeRanking({ ...ranking, kindOfBusiness: null, fit: null })).toBe('place 3 of 73 · No summary yet · £786k cash · 26 staff');
	});

	it('says when a person’s note on the email waits for an answer', () => {
		expect(describeRanking({ ...ranking, hasNoteWaiting: true })).toContain('· a note waits for an answer');
		expect(describeRanking({ ...ranking, isLinedUp: true })).toContain('· lined up to go');
	});

	it('marks where today’s limit falls', () => {
		expect(describeTodaysLine(7)).toBe('Today\'s limit: the 7 above can still go today.');
		expect(describeTodaysLine(0)).toContain('limit is reached');
	});
});
