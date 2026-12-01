import { describe, expect, it } from 'vitest';
import { isActiveStatus, isInEmployeeBand, isLimitedCompanyNumber, prospectPicking } from './pickedProspectRules';

describe('the firms YBT picks by itself', () => {
	it('are limited companies in England and Wales, Scotland or Northern Ireland', () => {
		expect(['01234567', 'SC123456', 'NI654321'].every(isLimitedCompanyNumber)).toBe(true);
	});

	it('are never LLPs, limited partnerships or other bodies', () => {
		expect(['OC123456', 'SO123456', 'LP012345', 'SL012345', 'IP12345R'].some(isLimitedCompanyNumber)).toBe(false);
	});

	it('are active, not on their way to being struck off', () => {
		expect(isActiveStatus('Active')).toBe(true);
		expect(isActiveStatus('Active - Proposal to Strike off')).toBe(false);
		expect(isActiveStatus('Liquidation')).toBe(false);
	});

	it('have a staff count inside the band, its ends included', () => {
		expect(isInEmployeeBand(prospectPicking.fewestEmployees)).toBe(true);
		expect(isInEmployeeBand(prospectPicking.mostEmployees)).toBe(true);
		expect(isInEmployeeBand(prospectPicking.fewestEmployees - 1)).toBe(false);
		expect(isInEmployeeBand(prospectPicking.mostEmployees + 1)).toBe(false);
	});
});
