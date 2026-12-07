/** A submitted form holding the fields given, as a browser would send it. */
export function formDataOf(fields: Record<string, string>): FormData {
	const formData = new FormData();
	for (const [name, value] of Object.entries(fields)) formData.set(name, value);
	return formData;
}
