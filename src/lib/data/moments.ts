const momentPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

/** Whether the text is one moment in time written out in full, such as 2026-12-17T09:00:00Z, as a page's starting point is. */
export function isMoment(value: string): boolean {
	return momentPattern.test(value) && !Number.isNaN(Date.parse(value));
}
