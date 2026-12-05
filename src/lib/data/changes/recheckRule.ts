/** A firm opened again within the hour is not read from Companies House twice. */
export const recheckAfterMilliseconds = 3_600_000;

/** Whether a company last checked at the moment given, or never, is due another look now. */
export function isDueACheck(checkedAt: string | null, nowMilliseconds: number): boolean {
	if (checkedAt === null) return true;
	return nowMilliseconds - Date.parse(checkedAt) > recheckAfterMilliseconds;
}
