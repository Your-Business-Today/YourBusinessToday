/** The column limit of prospect_approaches.ready_rank (0319), stated once for the door and the migration. */
export const lowestPlace = 1;
export const highestPlace = 100000;

/** Why the place asked for cannot be taken among the emails ready, naming the limit; null when it can. */
export function placeRefusal(place: unknown, readyCount: number): string | null {
	const isAPlace = typeof place === 'number' && Number.isInteger(place) && place >= lowestPlace && place <= readyCount;
	if (isAPlace) return null;
	return `place is a whole number from ${lowestPlace} to ${readyCount}, the number of emails at Ready to send. Nothing was moved.`;
}
