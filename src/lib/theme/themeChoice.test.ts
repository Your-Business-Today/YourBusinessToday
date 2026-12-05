import { describe, expect, it } from 'vitest';
import { ThemeChoices, themeAttributeFor, themeChoiceFrom } from './themeChoice';

describe('the theme a page arrives in', () => {
	it('is light for someone who has never chosen', () => {
		expect(themeChoiceFrom(undefined)).toBe(ThemeChoices.light);
	});

	it('is light when the cookie holds something that is not a choice', () => {
		expect(themeChoiceFrom('purple')).toBe(ThemeChoices.light);
	});

	it('keeps dark and match my device as chosen', () => {
		expect(themeChoiceFrom('dark')).toBe(ThemeChoices.dark);
		expect(themeChoiceFrom('device')).toBe(ThemeChoices.device);
	});

	it('names the theme on the root element for light and dark', () => {
		expect(themeAttributeFor(ThemeChoices.light)).toBe('data-theme="light"');
		expect(themeAttributeFor(ThemeChoices.dark)).toBe('data-theme="dark"');
	});

	it('names no theme when it follows the device', () => {
		expect(themeAttributeFor(ThemeChoices.device)).toBe('');
	});
});
