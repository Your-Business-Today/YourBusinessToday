import { englishWording } from './english/englishWording';
import { polishWording } from './polish/polishWording';
import { romanianWording } from './romanian/romanianWording';
import type { TradeReadyWording } from './tradeReadyWording';

export type Language = 'en' | 'pl' | 'ro';

export const englishLanguage: Language = 'en';

export const languages: Language[] = ['en', 'pl', 'ro'];

/** Each language named in itself, as a person who reads it looks for it. */
export const languageNames: Record<Language, string> = { en: 'English', pl: 'Polski', ro: 'Română' };

export const wordingIn: Record<Language, TradeReadyWording> = { en: englishWording, pl: polishWording, ro: romanianWording };

export function isLanguage(code: unknown): code is Language {
	return languages.some((language) => language === code);
}
