/** A staff form's fields as one input, the days of the week it ticks kept as a list. */
export function staffFormInput(form: FormData): Record<string, unknown> {
	return { ...Object.fromEntries(form), workingWeekdays: form.getAll('workingWeekdays') };
}
