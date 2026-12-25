import { describe, expect, it } from 'vitest';
import { boardPaperInputOf } from './boardPaperForm';
import { validateBoardroomPaper } from './validateBoardroomPaper';
import { boardPaperRefusals } from './boardroomPaperRules';

function formOf(fields: Record<string, string>): FormData {
	const formData = new FormData();
	Object.entries(fields).forEach(([name, value]) => formData.append(name, value));
	return formData;
}

const onTheSecondItem = { itemNumber: '2', title: 'Accounts' };
const file = { filename: 'accounts.pdf', mimeType: 'application/pdf', byteCount: '1000' };

describe("the meeting page's paper form", () => {
	it('reads a written note, and a file, as the input add_board_paper takes', () => {
		const note = validateBoardroomPaper(boardPaperInputOf(formOf({ ...onTheSecondItem, note: 'Cash is up.' })));
		expect(note).toEqual({ itemNumber: 2, title: 'Accounts', content: { kind: 'note', note: 'Cash is up.' } });
		const sent = validateBoardroomPaper(boardPaperInputOf(formOf({ ...onTheSecondItem, ...file })));
		expect(sent).toEqual({ itemNumber: 2, title: 'Accounts', content: { kind: 'file', ...file, byteCount: 1000 } });
	});

	it('is refused by the same check as the connector when both or neither are given', () => {
		expect(validateBoardroomPaper(boardPaperInputOf(formOf(onTheSecondItem)))).toBe(boardPaperRefusals.noteOrFile);
		expect(validateBoardroomPaper(boardPaperInputOf(formOf({ ...onTheSecondItem, ...file, note: 'Cash is up.' })))).toBe(boardPaperRefusals.noteOrFile);
	});
});
