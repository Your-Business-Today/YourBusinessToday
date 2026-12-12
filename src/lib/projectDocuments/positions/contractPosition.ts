/** A company's stance on one topic a contract covers: what it wants, and what it would accept at a push. */
export type ContractPosition = {
	id: string;
	organisationId: string;
	position: number;
	topic: string;
	stance: string;
	fallback: string | null;
	updatedAt: string;
};

/** A position's words, as a person or their Claude gives them. */
export type PositionGiven = { topic: string; stance: string; fallback: string | null };
