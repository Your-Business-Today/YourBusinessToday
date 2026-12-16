import { describe, expect, it } from 'vitest';
import { leadNoRoutes } from './leadNoRules';
import { leadNoStandingKinds, leadNoStandingOf } from './leadNoStanding';
import type { LeadNoFacts } from './leadNoFacts';

const today = '2026-12-16';

const nothingYet: LeadNoFacts = {
	hasSigned: false,
	hasAcceptedQuote: false,
	quoteDeclinedOn: null,
	refusal: null,
	roadmapFirstSeenOn: null,
	organisationOpenedOn: null,
	hasAcceptedFirstTerms: true,
	deletion: null
};

const factsWith = (changes: Partial<LeadNoFacts>): LeadNoFacts => ({ ...nothingYet, ...changes });

describe('where a lead stands on not going ahead', () => {
	it.each([
		['a declined quote', factsWith({ quoteDeclinedOn: '2026-12-10' }), leadNoRoutes.quoteDeclined, '2026-12-10', '2027-01-09'],
		['a No staff recorded', factsWith({ refusal: { toldOn: '2026-12-01', howTold: 'Phoned Jeremy' } }), leadNoRoutes.toldUsNo, '2026-12-01', '2026-12-31'],
		['60 days with no choice', factsWith({ roadmapFirstSeenOn: '2026-10-01' }), leadNoRoutes.noChoiceIn60Days, '2026-11-30', '2026-12-30'],
		[
			'first terms never accepted for 90 days',
			factsWith({ organisationOpenedOn: '2026-09-01', hasAcceptedFirstTerms: false }),
			leadNoRoutes.firstTermsNeverAccepted,
			'2026-11-30',
			'2026-11-30'
		]
	])('makes deletion due after %s', (_, facts, route, decidedOn, deleteBy) => {
		expect(leadNoStandingOf(facts, today)).toEqual({ kind: leadNoStandingKinds.due, leadNo: { route, decidedOn, deleteBy }, isOverdue: deleteBy < today });
	});

	it('counts the earliest No when there are two', () => {
		const facts = factsWith({ quoteDeclinedOn: '2026-12-10', refusal: { toldOn: '2026-12-05', howTold: 'Email to Nigel' } });
		const standing = leadNoStandingOf(facts, today);
		const leadNo = standing.kind === leadNoStandingKinds.due ? standing.leadNo : null;
		expect(leadNo?.route).toBe(leadNoRoutes.toldUsNo);
	});

	it('is still choosing inside the 60 days, and says when it counts as a No', () => {
		expect(leadNoStandingOf(factsWith({ roadmapFirstSeenOn: '2026-12-01' }), today)).toEqual({ kind: leadNoStandingKinds.choosing, countsAsNoOn: '2027-01-30' });
	});

	it('runs no clock for a lead that has not seen its roadmap or opened an organisation', () => {
		expect(leadNoStandingOf(nothingYet, today)).toEqual({ kind: leadNoStandingKinds.choosing, countsAsNoOn: null });
	});

	it('leaves a lead that accepted its quote alone, whatever its clocks say', () => {
		const facts = factsWith({ hasAcceptedQuote: true, roadmapFirstSeenOn: '2026-01-01' });
		expect(leadNoStandingOf(facts, today)).toEqual({ kind: leadNoStandingKinds.wentAhead });
	});

	it('leaves a company that signed as a client alone, however old its organisation', () => {
		const facts = factsWith({ hasSigned: true, organisationOpenedOn: '2025-01-01', hasAcceptedFirstTerms: false });
		expect(leadNoStandingOf(facts, today)).toEqual({ kind: leadNoStandingKinds.wentAhead });
	});

	it('does not clear an organisation whose first terms were accepted', () => {
		const facts = factsWith({ organisationOpenedOn: '2026-01-01', hasAcceptedFirstTerms: true });
		expect(leadNoStandingOf(facts, today).kind).toBe(leadNoStandingKinds.choosing);
	});

	it('marks a deletion late once its day has passed', () => {
		const standing = leadNoStandingOf(factsWith({ quoteDeclinedOn: '2026-11-01' }), today);
		expect(standing.kind === leadNoStandingKinds.due && standing.isOverdue).toBe(true);
	});
});
