export const ThemeChoices = {
	light: 'light',
	dark: 'dark',
	device: 'device'
} as const;

export type ThemeChoice = (typeof ThemeChoices)[keyof typeof ThemeChoices];

export const themeCookieName = 'ybt-theme';
export const themeCookieLifetimeInSeconds = 60 * 60 * 24 * 400;
export const themePlaceholder = '%ybt.theme%';

const everyThemeChoice: readonly string[] = Object.values(ThemeChoices);

export const themeChoiceLabels: Record<ThemeChoice, string> = {
	light: 'Light',
	dark: 'Dark',
	device: 'Match my device'
};

export function isThemeChoice(value: string | null | undefined): value is ThemeChoice {
	return value !== null && value !== undefined && everyThemeChoice.includes(value);
}

export function themeChoiceFrom(cookieValue: string | null | undefined): ThemeChoice {
	if (isThemeChoice(cookieValue)) return cookieValue;
	return ThemeChoices.light;
}

export function themeAttributeFor(choice: ThemeChoice): string {
	if (choice === ThemeChoices.device) return '';
	return `data-theme="${choice}"`;
}
