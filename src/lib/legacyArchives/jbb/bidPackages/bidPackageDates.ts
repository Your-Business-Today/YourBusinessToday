import { cardDayOf } from '../progress/progressDates';

const keptClock = /T(\d{2}:\d{2})/;

/** A kept moment as the tender tables wrote it, "05 Oct 2026 08:00"; the day alone where no time was kept. */
export function momentOf(kept: string): string {
	const clock = keptClock.exec(kept)?.[1];
	const day = cardDayOf(kept);
	return clock === undefined ? day : `${day} ${clock}`;
}
