import { describe, expect, it } from 'vitest';
import { describeCoverage } from './describeCoverage';
import { describeLinkedFirms, describeRegarding, listNames, regardedNames, type LinkedFirm } from './linkedFirm';
import { linkReasons } from './linkReasons';
import { pairNeedsTwoFirms, readFirmPair } from './linkRules';

const whiteSpider: LinkedFirm = {
	companyNumber: '02222222',
	name: 'WHITE SPIDER CLIMBING LIMITED',
	signals: [
		{ reason: linkReasons.sameEmail, detail: 'climb@whitespiderclimbing.com' },
		{ reason: linkReasons.sharedDirector, detail: 'Sam Example' }
	],
	isSkipped: false
};
const throughAnother: LinkedFirm = { companyNumber: '03333333', name: 'THIRD LTD', signals: [], isSkipped: true };

describe('linked firms as a card and a Claude read them', () => {
	it('says why each firm is linked, and that one email is regarding them all', () => {
		const said = describeLinkedFirms([whiteSpider, throughAnother]);
		expect(said).toContain('- WHITE SPIDER CLIMBING LIMITED (02222222): the same email address, climb@whitespiderclimbing.com; Sam Example is a director of both');
		expect(said).toContain('- THIRD LTD (03333333): linked through another of these companies [skipped: left out of the email]');
		expect(said).toContain('one email is written regarding them all');
		expect(describeLinkedFirms([])).toBe('Linked companies: none.');
	});

	it('names every company an email is regarding, the one it is addressed to first', () => {
		const open = { companyNumber: '01111111', name: 'CRAGGY ISLAND LIMITED' };
		const names = regardedNames(open, [whiteSpider], { companyNumber: '02222222', coveredCompanyNumbers: ['01111111'] });
		expect(names).toEqual(['WHITE SPIDER CLIMBING LIMITED', 'CRAGGY ISLAND LIMITED']);
		expect(describeRegarding(names)).toBe(', regarding WHITE SPIDER CLIMBING LIMITED and CRAGGY ISLAND LIMITED');
		expect(describeRegarding(['CRAGGY ISLAND LIMITED'])).toBe('');
		expect(listNames(['A', 'B', 'C'])).toBe('A, B and C');
	});

	it('says what a draft is regarding only when it is regarding linked firms', () => {
		expect(describeCoverage({ coveredCompanyNumbers: [] })).toBe('');
		expect(describeCoverage({ coveredCompanyNumbers: ['02222222'], draftsTakenOut: 1 })).toContain('regarding 02222222 as well, in place of 1 unsent email(s) to them');
	});
});

describe('a pair of firms a person decides about', () => {
	it('is kept in register form, the lower number first', () => {
		expect(readFirmPair(' 2222222', '01111111')).toEqual({ companyNumber: '01111111', otherCompanyNumber: '02222222' });
	});

	it('is refused when a number is not a company number, or the two are one firm', () => {
		expect(readFirmPair('01111111', 'not a number')).toContain('is not a company number');
		expect(readFirmPair('1111111', '01111111')).toBe(pairNeedsTwoFirms);
	});
});
