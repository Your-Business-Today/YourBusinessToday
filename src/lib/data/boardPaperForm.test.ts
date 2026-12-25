import { describe, expect, it } from 'vitest';
import { boardPaperInputOf } from './boardPaperForm';
import { validateBoardroomPaper } from './validateBoardroomPaper';
import { boardPaperRefusals } from './boardroomPaperRules';
import { formDataOf } from '$lib/tests/formDataOf';

const onTheSecondItem = { itemNumber: '2', title: 'Accounts' };
const file = { filename: 'accounts.pdf', mimeType: 'application/pdf', byteCount: '1000' };

describe("the meeting page's paper form", () => {
	it('reads a written note, and a file, as the input add_board_paper takes', () => {
		const note = validateBoardroomPaper(boardPaperInputOf(formDataOf({ ...onTheSecondItem, note: 'Cash is up.' })));
		expect(note).toEqual({ itemNumber: 2, title: 'Accounts', content: { kind: 'note', note: 'Cash is up.' } });
		const sent = validateBoardroomPaper(boardPaperInputOf(formDataOf({ ...onTheSecondItem, ...file })));
		expect(sent).toEqual({ itemNumber: 2, title: 'Accounts', content: { kind: 'file', ...file, byteCount: 1000 } });
	});

	it('is refused by the same check as the connector when both or neither are given', () => {
		expect(validateBoardroomPaper(boardPaperInputOf(formDataOf(onTheSecondItem)))).toBe(boardPaperRefusals.noteOrFile);
		expect(validateBoardroomPaper(boardPaperInputOf(formDataOf({ ...onTheSecondItem, ...file, note: 'Cash is up.' })))).toBe(boardPaperRefusals.noteOrFile);
	});
});
