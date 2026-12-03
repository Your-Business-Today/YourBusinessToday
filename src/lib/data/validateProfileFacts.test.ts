import { describe, expect, it } from 'vitest';
import { profileFactLimits } from './profileFactRules';
import { validateProfileFacts } from './validateProfileFacts';

const captureId = '11111111-1111-4111-8111-111111111111';
const personId = '22222222-2222-4222-8222-222222222222';
const job = { organisation: 'Rivers Build Ltd', kind: 'job', title: 'Managing Director', startedOn: '2015-03', isCurrent: true };
const qualification = { kind: 'qualification', label: 'Chartered Builder (MCIOB)', awardedOn: '2012' };
const profile = { captureId, personId, headline: 'MD at Rivers Build', positions: [job], credentials: [qualification] };

describe('the facts read from a screenshot of a profile', () => {
	it('takes a profile with its career and credentials', () => {
		const facts = validateProfileFacts(profile);
		expect(facts).toMatchObject({
			fields: { headline: 'MD at Rivers Build', location: null, about: null },
			positions: [{ organisation: { name: 'Rivers Build Ltd', kind: 'company', clientId: null, companyNumber: null }, kind: 'job', startedOn: '2015-03', endedOn: null, isCurrent: true }],
			credentials: [{ kind: 'qualification', label: 'Chartered Builder (MCIOB)', detail: null, awardedOn: '2012' }]
		});
	});

	it('names the field that does not fit its column', () => {
		expect(validateProfileFacts({ ...profile, captureId: '' })).toContain('captureId is needed');
		expect(validateProfileFacts({ ...profile, positions: [{ ...job, startedOn: 'March 2015' }] })).toBe(
			'positions[0].startedOn is a month as YYYY-MM or a year as YYYY.'
		);
		expect(validateProfileFacts({ ...profile, positions: [{ ...job, kind: 'hobby' }] })).toContain('positions[0].kind is one of');
		expect(validateProfileFacts({ ...profile, credentials: [{ kind: 'skill', label: '' }] })).toContain('credentials[0].label is needed');
		const longHeadline = 'x'.repeat(profileFactLimits.longestHeadline + 1);
		expect(validateProfileFacts({ ...profile, headline: longHeadline })).toBe(`headline is at most ${profileFactLimits.longestHeadline} characters.`);
		expect(validateProfileFacts({ ...profile, positions: [{ ...job, companyNumber: '123' }] })).toContain('positions[0].companyNumber');
	});

	it('refuses anything outside business capacity, naming the field and what it is about', () => {
		expect(validateProfileFacts({ ...profile, about: 'Proud father of three and married to Jo.' })).toBe(
			'about reads as being about family, which is never kept: only what someone does in a business capacity is.'
		);
		expect(validateProfileFacts({ ...profile, credentials: [{ kind: 'talk', label: 'Living with depression' }] })).toContain(
			'credentials[0].label reads as being about health'
		);
		expect(validateProfileFacts({ ...profile, positions: [{ ...job, organisation: 'Unite trade union', kind: 'membership' }] })).toContain(
			'about union membership'
		);
	});

	it('refuses more positions than a profile is kept with', () => {
		const tooMany = Array.from({ length: profileFactLimits.mostPositions + 1 }, () => job);
		expect(validateProfileFacts({ ...profile, positions: tooMany })).toBe(`positions holds at most ${profileFactLimits.mostPositions}.`);
	});
});
