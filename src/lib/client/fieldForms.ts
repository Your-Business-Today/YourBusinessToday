/** Send the form a field sits in, for a field that saves the moment it changes. */
export function submitOwnForm(event: Event): void {
	const field = event.currentTarget as HTMLInputElement | HTMLSelectElement;
	field.form?.requestSubmit();
}
