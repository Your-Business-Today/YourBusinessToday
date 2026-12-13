import { formatBritishDate } from '$lib/data/britishDate';

/** One kept value as a settings pane lists it: the column's name in words, and its value as exported. */
export type ArchivedField = { label: string; value: string };

const keyOrFileReference = /(Id|BlobRef|ContentType)$/;
const exportedMoment = /^\d{4}-\d{2}-\d{2}T/;
const wordBreak = /([a-z0-9])([A-Z])/g;
const notKept = 'Not set';

/** A row's fields in the order the export kept them, leaving out its keys and file references, dates read as dates. */
export function archivedFieldListOf(fields: Record<string, string>): ArchivedField[] {
	return Object.entries(fields)
		.filter(([column]) => !keyOrFileReference.test(column))
		.map(([column, value]) => ({ label: columnInWords(column), value: valueToShow(value) }));
}

/** A column's name as words: "ContractAdministratorName" reads "Contract administrator name". */
export function columnInWords(column: string): string {
	const spaced = column.replace(wordBreak, '$1 $2').toLowerCase();
	return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/** A kept value for display: a moment as its day, an empty value as not set, anything else exactly as exported. */
export function valueToShow(value: string): string {
	if (value === '') return notKept;
	if (exportedMoment.test(value)) return formatBritishDate(value);
	return value;
}
