import { describe, expect, it } from 'vitest';
import { phoneLineRefusals } from './phoneLineRefusals';
import { putThroughIdOf, validatePutThroughPerson, validateTeamMailbox } from './putThroughRules';

const madeUpPutThroughId = '58585858-5858-4858-8858-000000000011';

const wellFormedPerson = {
	lineCode: '2041',
	name: 'Office phone',
	number: '+447700900150',
	whenToUse: 'In office hours, when a caller asks for the office.'
};

describe('someone to put callers through to, checked against their columns', () => {
	it('is added when no putThroughId is given', () => {
		expect(validatePutThroughPerson(wellFormedPerson)).toEqual({ ...wellFormedPerson, isRungFirst: false, putThroughId: null, accountEmail: null, callHours: null });
	});

	it('rings first, before the voice agent answers, when the box is ticked or true is given', () => {
		expect(validatePutThroughPerson({ ...wellFormedPerson, isRungFirst: 'on' })).toMatchObject({ isRungFirst: true });
		expect(validatePutThroughPerson({ ...wellFormedPerson, isRungFirst: 'true' })).toMatchObject({ isRungFirst: true });
	});

	it('changes the one named by its putThroughId', () => {
		const given = { ...wellFormedPerson, putThroughId: madeUpPutThroughId };
		expect(validatePutThroughPerson(given)).toEqual({ ...given, isRungFirst: false, accountEmail: null, callHours: null });
	});

	it('holds the address their messages go to in lower case', () => {
		expect(validatePutThroughPerson({ ...wellFormedPerson, accountEmail: ' Dana@HarbourLane.example ' })).toMatchObject({ accountEmail: 'dana@harbourlane.example' });
	});

	it('holds the hours the receptionist may ring them in, and refuses hours that do not fit', () => {
		const given = { ...wellFormedPerson, passedOnFrom: '09:00', passedOnUntil: '17:00' };
		expect(validatePutThroughPerson(given)).toMatchObject({ callHours: { from: '09:00', until: '17:00', isEveryDay: false } });
		expect(validatePutThroughPerson({ ...given, passedOnUntil: '' })).toBe(phoneLineRefusals.callHoursNotTimes);
	});

	it.each([
		['an account that is not an email address', { accountEmail: 'Dana' }, phoneLineRefusals.accountEmailNotAnAddress],
		['a putThroughId that is not one', { putThroughId: 'office' }, phoneLineRefusals.putThroughNotKnown],
		['a number not in international form', { number: '01234 567890' }, phoneLineRefusals.numberNotInternational],
		['a ring-first answer that is neither yes nor no', { isRungFirst: 'maybe' }, phoneLineRefusals.isRungFirstNotYesOrNo],
		['no word on when to use them', { whenToUse: '' }, phoneLineRefusals.whenToUseMissing],
		['too many words on when to use them', { whenToUse: 'w'.repeat(1001) }, phoneLineRefusals.whenToUseTooLong]
	])('refuses %s', (_, change, refusal) => {
		expect(validatePutThroughPerson({ ...wellFormedPerson, ...change })).toBe(refusal);
	});

	it('names the one to take off only by an id it could hold', () => {
		expect(putThroughIdOf({ putThroughId: madeUpPutThroughId })).toBe(madeUpPutThroughId);
		expect(putThroughIdOf({ putThroughId: 'Office phone' })).toBeNull();
	});
});

describe('a team mailbox on a line', () => {
	it('is given to a team by a lower-case word', () => {
		const given = { lineCode: '2041', team: 'accounts', mailbox: 'accounts@harbourlane.example' };
		expect(validateTeamMailbox(given)).toEqual(given);
	});

	it('is taken off when no mailbox is given', () => {
		expect(validateTeamMailbox({ lineCode: '2041', team: 'accounts', mailbox: '' })).toEqual({
			lineCode: '2041',
			team: 'accounts',
			mailbox: null
		});
	});

	it('refuses a team that is not a lower-case word', () => {
		expect(validateTeamMailbox({ lineCode: '2041', team: 'Accounts Team', mailbox: '' })).toBe(phoneLineRefusals.teamNotAWord);
	});
});
