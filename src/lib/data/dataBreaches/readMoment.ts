import { momentOnUkClock } from '$lib/data/ukClock';

const ukClockPattern = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/;
const zonedPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

/** A moment written as a UK clock shows it (YYYY-MM-DDTHH:MM, as the form sends it) or with its offset (ISO 8601); null when it is neither. */
export function readMoment(text: string): Date | null {
	const onUkClock = ukClockPattern.exec(text);
	if (onUkClock !== null) return momentOnUkClock({ date: onUkClock[1], time: onUkClock[2] });
	if (!zonedPattern.test(text)) return null;
	const moment = new Date(text);
	return Number.isNaN(moment.getTime()) ? null : moment;
}
