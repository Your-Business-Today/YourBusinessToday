import {
	ThemeChoices,
	themeChoiceFrom,
	themeCookieLifetimeInSeconds,
	themeCookieName,
	type ThemeChoice
} from '$lib/theme/themeChoice';

const themeAttributeName = 'data-theme';

export function readChosenTheme(): ThemeChoice {
	const root = document.documentElement;
	const rootTheme = root.getAttribute(themeAttributeName);
	if (rootTheme === null) return ThemeChoices.device;
	return themeChoiceFrom(rootTheme);
}

export function chooseTheme(choice: ThemeChoice): void {
	document.cookie = `${themeCookieName}=${choice}; path=/; max-age=${themeCookieLifetimeInSeconds}; samesite=lax`;
	const root = document.documentElement;
	if (choice === ThemeChoices.device) {
		root.removeAttribute(themeAttributeName);
		return;
	}
	root.setAttribute(themeAttributeName, choice);
}
