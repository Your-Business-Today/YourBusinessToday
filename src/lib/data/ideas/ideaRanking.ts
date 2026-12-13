import type { IdeaMove } from './ideaRules';

/** The idea a move puts the moved idea beside, in the list as shown, and on which side of it. */
type Neighbour = { ideaId: string; isAbove: boolean };

const neighbourFinders: Record<IdeaMove, (shownIds: string[], position: number) => Neighbour | null> = {
	up: (shownIds, position) => (position > 0 ? { ideaId: shownIds[position - 1], isAbove: true } : null),
	down: (shownIds, position) => (position < shownIds.length - 1 ? { ideaId: shownIds[position + 1], isAbove: false } : null),
	top: (shownIds, position) => (position > 0 ? { ideaId: shownIds[0], isAbove: true } : null)
};

/**
 * The whole ranking, best first, after one idea moves within the list as shown — every idea, or one category's.
 * Ideas not shown keep their places. Null when the idea is not shown, or is already as far as it can go.
 */
export function rankingAfterMove(rankedIds: string[], shownIds: string[], ideaId: string, move: IdeaMove): string[] | null {
	const position = shownIds.indexOf(ideaId);
	if (position === -1) return null;
	const neighbour = neighbourFinders[move](shownIds, position);
	if (neighbour === null) return null;
	const others = rankedIds.filter((rankedId) => rankedId !== ideaId);
	const neighbourPlace = others.indexOf(neighbour.ideaId);
	const place = neighbour.isAbove ? neighbourPlace : neighbourPlace + 1;
	return [...others.slice(0, place), ideaId, ...others.slice(place)];
}
