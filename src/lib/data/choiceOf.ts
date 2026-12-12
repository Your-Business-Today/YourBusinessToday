/** Whether the value is one of a column's allowed choices, so it can be kept as that choice. */
export function isChoiceOf<Choice extends string>(choices: readonly Choice[], value: string): value is Choice {
	return (choices as readonly string[]).includes(value);
}
