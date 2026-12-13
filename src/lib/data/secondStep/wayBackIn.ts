/** One ask for a way back in by someone who lost their second step, and, once confirmed, who confirmed it and when. */
export type WayBackIn = {
	id: string;
	accountEmail: string;
	askedAt: string;
	confirmedByEmail: string | null;
	confirmedAt: string | null;
};

export const wayBackInColumns = 'id, account_email, asked_at, confirmed_by_email, confirmed_at';

export function parseWayBackIn(row: Record<string, unknown>): WayBackIn {
	return {
		id: String(row.id),
		accountEmail: String(row.account_email),
		askedAt: String(row.asked_at),
		confirmedByEmail: row.confirmed_by_email === null ? null : String(row.confirmed_by_email),
		confirmedAt: row.confirmed_at === null ? null : String(row.confirmed_at)
	};
}

export function isWaitingForConfirmation(wayBackIn: WayBackIn): boolean {
	return wayBackIn.confirmedAt === null;
}
