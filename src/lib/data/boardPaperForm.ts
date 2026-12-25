/** The names of the fields a director adds a paper to an agenda item with on the meeting page. */
export const boardPaperFields = {
	itemNumber: 'itemNumber',
	title: 'title',
	note: 'note',
	filename: 'filename',
	mimeType: 'mimeType',
	byteCount: 'byteCount',
	paperId: 'paperId'
} as const;

/** The paper form, as the input add_board_paper takes: a written note, or a file as the browser describes it. */
export function boardPaperInputOf(formData: FormData): Record<string, unknown> {
	const { itemNumber, byteCount, ...textFields } = boardPaperFields;
	const words = Object.values(textFields).map((field) => [field, String(formData.get(field) ?? '')]);
	const describedByteCount = formData.get(byteCount);
	const size = describedByteCount === null ? undefined : Number(describedByteCount);
	return { ...Object.fromEntries(words), itemNumber: Number(formData.get(itemNumber)), byteCount: size };
}
