/** The names of the fields a director rewords or withdraws an agenda item with on the meeting page. */
export const agendaItemFields = { itemNumber: 'itemNumber', title: 'title', purpose: 'purpose' } as const;

function itemNumberOf(formData: FormData): number {
	return Number(formData.get(agendaItemFields.itemNumber));
}

/** The rewording form, as the input change_board_agenda takes, so the one check reads both. */
export function agendaRewordingInputOf(formData: FormData): Record<string, unknown> {
	const title = String(formData.get(agendaItemFields.title) ?? '');
	const purpose = String(formData.get(agendaItemFields.purpose) ?? '');
	return { reword: [{ number: itemNumberOf(formData), title, purpose }] };
}

/** The Withdraw press, as the input change_board_agenda takes. */
export function agendaWithdrawalInputOf(formData: FormData): Record<string, unknown> {
	return { withdraw: [itemNumberOf(formData)] };
}
