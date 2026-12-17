/** The pages a line of the brief opens, under the organisation it belongs to. */
export const briefPages = {
	brief: 'brief',
	approvals: 'books/approvals',
	payables: 'books/payables',
	cashflow: 'books/cashflow',
	deadlines: 'deadlines',
	staff: 'staff',
	chat: 'chat'
} as const;

export type BriefPage = (typeof briefPages)[keyof typeof briefPages];

export function briefPageAddress(organisationId: string, page: BriefPage): string {
	return `/organisations/${organisationId}/${page}`;
}

export function chatRoomAddress(organisationId: string, roomId: string): string {
	return `${briefPageAddress(organisationId, briefPages.chat)}/${roomId}`;
}
