/** The answer to what a director asks of the board from their seat, and whether it was kept. */
export type SeatAnswer = { answer: string; isKept: boolean };

export function refused(answer: string): SeatAnswer {
	return { answer, isKept: false };
}

export function kept(answer: string): SeatAnswer {
	return { answer, isKept: true };
}
