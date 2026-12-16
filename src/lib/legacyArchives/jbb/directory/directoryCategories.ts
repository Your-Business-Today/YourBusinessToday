/** The kinds of firm the directory held, by the number the export kept, in the portal's own order. */
export const directoryCategoryNames: Record<string, string> = {
	'0': 'Subcontractor',
	'1': 'Client',
	'2': 'Architect',
	'3': 'Supplier',
	'4': 'Other',
	'5': 'Labour',
	'6': 'Overhead'
};

const otherCategory = 'Other';

/** A kept category as the directory's Type pill wrote it. */
export function categoryNameOf(category: string): string {
	return directoryCategoryNames[category] ?? otherCategory;
}

/** The Type filter's choices, as the portal listed them. */
export const directoryCategoryChoices = Object.entries(directoryCategoryNames).map(([value, label]) => ({ value, label }));
