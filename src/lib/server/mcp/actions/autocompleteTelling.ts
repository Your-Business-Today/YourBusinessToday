import { autocompleteSentence, autocompleteWord, type AutocompleteSetting } from '$lib/data/autocomplete';

/** ", autocomplete on" on a goal's line. Autocomplete is how staff schedule builds, so nobody else is told of it. */
export function goalAutocompleteClause(isAutocomplete: boolean, isStaff: boolean): string {
	if (!isStaff) return '';
	return `, autocomplete ${autocompleteWord(isAutocomplete)}`;
}

/** "Autocomplete on, following its goal." on a task read by staff, and no line for anyone else. */
export function taskAutocompleteLine(
	setting: AutocompleteSetting,
	isGoalAutocomplete: boolean | null,
	isStaff: boolean
): string | null {
	if (!isStaff) return null;
	return autocompleteSentence(setting, isGoalAutocomplete);
}

/** " with autocomplete on" in what staff are told on raising a task, and nothing for anyone else. */
export function raisedAutocompleteClause(isAutocomplete: boolean, isStaff: boolean): string {
	if (!isStaff) return '';
	return ` with autocomplete ${autocompleteWord(isAutocomplete)}`;
}
