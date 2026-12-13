import { isLanguage } from '../wording/languages';

/** The limits the database puts on a Trade Ready save, stated once for the page, the connector and the migration. */
export const tradeReadySaveRules = { savedMostCharacters: 200000 };

/** Why the language sent is not one Trade Ready speaks, or null when it is. */
export function validateTradeReadyLanguage(language: unknown): string | null {
	const languageProblem = validateTradeReadyLanguage(language);
	if (languageProblem !== null) return languageProblem;
	return null;
}

/** Why what was sent cannot be saved, naming the field and the limit, or null when it fits. */
export function validateTradeReadySave(saved: unknown, language: unknown): string | null {
	if (!isLanguage(language)) return 'language must be one of en, pl or ro';
	const isObject = typeof saved === 'object' && saved !== null && !Array.isArray(saved);
	if (!isObject) return 'saved must be an object, as Trade Ready keeps it on the phone';
	const { savedMostCharacters } = tradeReadySaveRules;
	const { length: savedLength } = JSON.stringify(saved);
	if (savedLength > savedMostCharacters) return `saved must be at most ${savedMostCharacters} characters`;
	return null;
}

/** What was typed as the save, read back from the text a form or a tool sends, or null when it is not JSON. */
export function savedFromText(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}
