/** What the form says of the file: each described field as typed, and none that was left out. */
export function describedAs(formData: FormData, describedFields: string[]): Record<string, string> {
	const given = describedFields.map((field) => [field, formData.get(field)] as const);
	return Object.fromEntries(given.filter(([, value]) => typeof value === 'string')) as Record<string, string>;
}
