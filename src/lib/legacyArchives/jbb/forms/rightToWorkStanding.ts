import { daysBetween } from '$lib/data/days';
import { keptDateOf } from '../requests/requestReadings';
import { isStillEngaged, type ArchivedRightToWorkCheck } from './archivedRightToWorkCheck';
import { followUpDaysBeforeExpiry, gapsIn, isCleared, isDoNotStart, isLate } from './rightToWorkRules';
import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { RegisterPill } from './registerPill';

/** The permission's expiry with the days left on the day the export was built, as the register's Expiry pill read it. */
export function expiryOf(check: ArchivedRightToWorkCheck, asAtDay: string): RegisterPill {
	if (check.permissionExpiresOn === '' && !check.isTimeLimited) return { label: 'No time limit', tone: 'neutral' };
	if (check.permissionExpiresOn === '') return { label: 'Time-limited, no date recorded', tone: 'negative' };
	const daysLeft = daysBetween(asAtDay, check.permissionExpiresOn);
	const left = daysLeft < 0 ? `expired ${-daysLeft}d ago` : `${daysLeft}d left`;
	return { label: `${keptDateOf(check.permissionExpiresOn)} · ${left}`, tone: expiryToneOf(daysLeft) };
}

function expiryToneOf(daysLeft: number): BadgeTone {
	if (daysLeft < 0) return 'negative';
	if (daysLeft <= followUpDaysBeforeExpiry) return 'warning';
	return 'positive';
}

/** Do not start, cleared or not finished, as the register's Outcome pill read it. */
export function outcomeOf(check: ArchivedRightToWorkCheck): RegisterPill {
	if (isDoNotStart(check)) return { label: 'Do not start', tone: 'negative' };
	if (isCleared(check)) return { label: 'Cleared', tone: 'positive' };
	return { label: 'Not finished', tone: 'warning' };
}

function isExpiring(check: ArchivedRightToWorkCheck, asAtDay: string): boolean {
	if (check.permissionExpiresOn === '') return check.isTimeLimited;
	return daysBetween(asAtDay, check.permissionExpiresOn) <= followUpDaysBeforeExpiry;
}

const counted = (count: number, one: string, many: string): string => (count === 1 ? `1 ${one}` : `${count} ${many}`);

/** The register's one line on what needed a look among the people still engaged; empty when nothing did. */
export function needsALookOf(checks: ArchivedRightToWorkCheck[], asAtDay: string): string {
	const current = checks.filter(isStillEngaged);
	const countOf = (reading: (check: ArchivedRightToWorkCheck) => boolean) => current.filter(reading).length;
	const parts = [
		[countOf((check) => !isDoNotStart(check) && gapsIn(check).length > 0), 'check not finished', 'checks not finished'],
		[countOf((check) => isExpiring(check, asAtDay)), 'expiring or expired', 'expiring or expired'],
		[countOf(isDoNotStart), 'recorded as do not start', 'recorded as do not start'],
		[countOf(isLate), 'late check', 'late checks']
	] as const;
	return parts
		.filter(([count]) => count > 0)
		.map(([count, one, many]) => counted(count, one, many))
		.join(' · ');
}
