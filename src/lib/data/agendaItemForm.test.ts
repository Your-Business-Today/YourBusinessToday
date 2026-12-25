import { describe, expect, it } from 'vitest';
import { agendaRewordingInputOf, agendaWithdrawalInputOf } from './agendaItemForm';
import { validateAgendaChange } from './validateAgendaChange';
import { boardroomMeetingRefusals } from './boardroomMeetingRules';

function formOf(fields: Record<string, string>): FormData {
	const formData = new FormData();
	Object.entries(fields).forEach(([name, value]) => formData.append(name, value));
	return formData;
}

describe("the meeting page's agenda item forms", () => {
	it('reads a rewording as the input change_board_agenda takes', () => {
		const form = formOf({ itemNumber: '2', title: ' The bank ', purpose: 'noting' });
		expect(validateAgendaChange(agendaRewordingInputOf(form))).toEqual({ add: [], reword: [{ number: 2, title: 'The bank', purpose: 'noting' }], withdraw: [] });
	});

	it('is refused by the same check as the connector when the title is emptied', () => {
		const form = formOf({ itemNumber: '2', title: ' ', purpose: 'noting' });
		expect(validateAgendaChange(agendaRewordingInputOf(form))).toBe(boardroomMeetingRefusals.titleMissing);
	});

	it('reads a withdrawal by its number, and refuses one with none', () => {
		expect(validateAgendaChange(agendaWithdrawalInputOf(formOf({ itemNumber: '1' })))).toEqual({ add: [], reword: [], withdraw: [1] });
		expect(validateAgendaChange(agendaWithdrawalInputOf(formOf({})))).toBe(boardroomMeetingRefusals.withdrawNotNumbers);
	});
});
