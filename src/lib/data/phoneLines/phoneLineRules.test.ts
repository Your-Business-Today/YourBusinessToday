import { describe, expect, it } from 'vitest';
import { phoneLineRefusals } from './phoneLineRefusals';
import { validatePhoneLine } from './phoneLineRules';

const madeUpCompanyId = '22222222-2222-4222-8222-222222222222';

const wellFormedLine = {
	lineCode: '2041',
	number: '+447700900141',
	name: 'Harbour Lane Reception 2041',
	organisationId: madeUpCompanyId,
	mailbox: 'hello@harbourlane.example',
	greeting: 'Hello, you are through to Harbour Lane.'
};

describe('a phone line checked against its columns', () => {
	it('takes a well-formed line with the spaces round each value taken off', () => {
		expect(validatePhoneLine({ ...wellFormedLine, name: '  Harbour Lane Reception 2041 ' })).toEqual(wellFormedLine);
	});

	it.each([
		['a line code with a space', { lineCode: '20 41' }, phoneLineRefusals.lineCodeNotACode],
		['a line code too long', { lineCode: '1'.repeat(21) }, phoneLineRefusals.lineCodeNotACode],
		['a number not in international form', { number: '07700900141' }, phoneLineRefusals.numberNotInternational],
		['no name', { name: '' }, phoneLineRefusals.nameMissing],
		['a name too long', { name: 'n'.repeat(121) }, phoneLineRefusals.nameTooLong],
		['no company', { organisationId: '' }, phoneLineRefusals.companyMissing],
		['a mailbox that is not an address', { mailbox: 'hello' }, phoneLineRefusals.mailboxNotAnAddress],
		['no greeting', { greeting: ' ' }, phoneLineRefusals.greetingMissing],
		['a greeting too long', { greeting: 'g'.repeat(1001) }, phoneLineRefusals.greetingTooLong]
	])('refuses %s, naming it, and cuts nothing to fit', (_, change, refusal) => {
		expect(validatePhoneLine({ ...wellFormedLine, ...change })).toBe(refusal);
	});
});
