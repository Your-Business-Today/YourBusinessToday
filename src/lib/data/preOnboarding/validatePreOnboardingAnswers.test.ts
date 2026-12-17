import { describe, expect, it } from 'vitest';
import { validatePreOnboardingAnswers } from './validatePreOnboardingAnswers';

describe('validatePreOnboardingAnswers', () => {
	it('keeps a pick, a set of ticks and typed words, and leaves out what was skipped', () => {
		const given = { reasonForContact: ['Chasing money'], systems: ['Spreadsheets', 'Paper'], trade: [''], filledInBy: [' Sam, office manager '] };
		expect(validatePreOnboardingAnswers(given)).toEqual({ reasonForContact: 'Chasing money', systems: ['Spreadsheets', 'Paper'], filledInBy: 'Sam, office manager' });
	});

	it('takes "Not sure" on any card', () => {
		expect(validatePreOnboardingAnswers({ adminHours: ['Not sure'], systems: ['Not sure'] })).toEqual({ adminHours: 'Not sure', systems: ['Not sure'] });
	});

	it('refuses a choice the card did not offer, naming the question', () => {
		expect(validatePreOnboardingAnswers({ adminHours: ['About 12'] })).toContain('Choose from the answers listed');
	});

	it('refuses two picks on a pick-one card', () => {
		expect(validatePreOnboardingAnswers({ trade: ['Cleaning and facilities', 'Property management'] })).toContain('Choose one answer');
	});

	it('refuses typed words over their limit rather than cutting them', () => {
		expect(validatePreOnboardingAnswers({ timeBackExample: ['x'.repeat(501)] })).toBe('One quick example, if you like: at most 500 characters.');
	});

	it('asks nothing about turnover, profit or salaries', () => {
		expect(validatePreOnboardingAnswers({ salary: ['40000'], turnover: ['1000000'] })).toEqual({});
	});
});
